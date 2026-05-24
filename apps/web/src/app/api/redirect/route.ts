import { NextRequest, NextResponse } from 'next/server';
import { AffiliateService } from '@/services/affiliate.service';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const productId = searchParams.get('p');
  const trackingId = searchParams.get('t');

  if (!productId || !trackingId) {
    return new NextResponse('Missing required parameters', { status: 400 });
  }

  // Get IP (handling proxies if any, Vercel/Next.js sets x-forwarded-for)
  const ip = req.headers.get('x-forwarded-for') || req.ip || '127.0.0.1';
  // Basic IP hashing for privacy/anonymization before storage
  const ipHash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip))
    .then(b => Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''));

  const userAgent = req.headers.get('user-agent') || 'unknown';

  try {
    const redirectUrl = await AffiliateService.processClick(productId, trackingId, ipHash, userAgent);
    
    // We use a 302 Found redirect for tracking links to ensure they aren't aggressively cached
    return NextResponse.redirect(redirectUrl, 302);
  } catch (error: any) {
    console.error('Redirect error:', error);
    if (error.message === 'Product not found') {
      return new NextResponse('Product not found', { status: 404 });
    }
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
