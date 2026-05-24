// Supabase Edge Function — /go/{tracking_id}
// Deno runtime (deployed to Supabase Edge Functions)
// Anti-Fraud & Secure Redirect System

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';
import { MarketplaceFactory } from './adapters.ts';

const ALLOWED_DOMAINS = [
  'shopee.co.id',
  'tokopedia.com',
  'amazon.com',
  'amazon.co.jp',
  'lazada.co.id',
  'bukalapak.com',
] as const;

// Known bot/crawler patterns
const BOT_USER_AGENTS = [
  'bot', 'spider', 'crawler', 'python-requests', 'curl', 'wget', 'postman', 'insomnia', 'lighthouse'
];

/**
 * Strictly validates that the URL is HTTPS and belongs to a whitelisted domain.
 */
function isSafeUrl(rawUrl: string): boolean {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== 'https:') return false;
    return ALLOWED_DOMAINS.some(
      (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)
    );
  } catch {
    return false;
  }
}

/**
 * Sanitizes input string to prevent injection
 */
function sanitize(input: string | null | undefined): string | null {
  if (!input) return null;
  return input.slice(0, 500).replace(/[\x00-\x1F\x7F-\x9F]/g, '');
}

/**
 * Heuristics to determine if a click is from a bot or missing valid browser headers
 */
function isSuspiciousUserAgent(userAgent: string | null): boolean {
  if (!userAgent || userAgent.length < 10) return true;
  const uaLower = userAgent.toLowerCase();
  return BOT_USER_AGENTS.some((botStr) => uaLower.includes(botStr));
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const url = new URL(req.url);
    const pathParts = url.pathname.split('/').filter(Boolean);
    const trackingId = sanitize(pathParts[pathParts.length - 1]);

    if (!trackingId || !/^[a-zA-Z0-9_-]{4,32}$/.test(trackingId)) {
      return new Response('Invalid tracking ID', { status: 400 });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Missing Supabase environment variables');
      return new Response('Internal Server Error', { status: 500 });
    }

    // Service Role is required here to securely bypass RLS and perform fraud checks
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // 1. Look up the affiliate link securely
    const { data: link, error: linkError } = await supabase
      .from('affiliate_links')
      .select('id, original_url, marketplace, user_id')
      .eq('tracking_id', trackingId)
      .single();

    if (linkError || !link) {
      return new Response('Link not found', { status: 404 });
    }

    if (!isSafeUrl(link.original_url)) {
      return new Response('Unsafe redirect destination', { status: 400 });
    }

    // 2. Extract Request Metadata
    const ipAddress = sanitize(
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      req.headers.get('x-real-ip') ??
      '0.0.0.0'
    );
    const userAgent = sanitize(req.headers.get('user-agent'));
    const referer = sanitize(req.headers.get('referer'));

    // 3. Fraud Detection (Velocity Check & Heuristics)
    let isSuspicious = false;

    // Check 1: User-Agent Heuristics
    if (isSuspiciousUserAgent(userAgent)) {
      isSuspicious = true;
    } else {
      // Check 2: IP Velocity (Rate Limiting)
      // Query how many clicks this IP made in the last 10 seconds
      const tenSecondsAgo = new Date(Date.now() - 10000).toISOString();
      const { count, error: countError } = await supabase
        .from('click_logs')
        .select('*', { count: 'exact', head: true })
        .eq('ip_address', ipAddress)
        .gte('clicked_at', tenSecondsAgo);

      if (!countError && count !== null && count > 5) {
        // More than 5 clicks in 10 seconds from the same IP -> Flag as suspicious
        isSuspicious = true;
      }
    }

    // 4. Log the click asynchronously
    supabase
      .from('click_logs')
      .insert({
        affiliate_link_id: link.id,
        link_owner_id: link.user_id,
        ip_address: ipAddress,
        user_agent: userAgent,
        referer: referer,
        marketplace: link.marketplace,
        is_suspicious: isSuspicious,
      })
      .then(({ error }) => {
        if (error) console.error('[DB Error] Failed to insert click log:', error.message);
      });

    // 5. Generate REAL Affiliate Link dynamically
    const adapter = MarketplaceFactory.getAdapter(link.marketplace);
    let finalRedirectUrl = link.original_url;

    if (adapter) {
      finalRedirectUrl = adapter.generateAffiliateLink(link.original_url);
    } else {
      console.warn(`No adapter found for marketplace: ${link.marketplace}`);
    }

    // 6. Redirect 
    return new Response(null, {
      status: 302,
      headers: {
        Location: finalRedirectUrl,
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'X-Content-Type-Options': 'nosniff',
      },
    });

  } catch (err) {
    console.error('[CRITICAL] Unhandled Edge Function Error:', err);
    return new Response('Internal Server Error', { status: 500 });
  }
});
