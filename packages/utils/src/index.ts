import { Marketplace } from '@tetuku/types';

// ─────────────────────────────────────
// PRICE FORMATTING
// ─────────────────────────────────────

export function formatPrice(
  amount: number,
  currency: string = 'IDR',
  locale: string = 'id-ID',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function calculateDiscount(
  original: number,
  current: number,
): number {
  if (original <= 0) return 0;
  return Math.round(((original - current) / original) * 100);
}

// ─────────────────────────────────────
// MARKETPLACE UTILS
// ─────────────────────────────────────

export const MARKETPLACE_LABELS: Record<Marketplace, string> = {
  [Marketplace.SHOPEE]: 'Shopee',
  [Marketplace.TOKOPEDIA]: 'Tokopedia',
  [Marketplace.AMAZON]: 'Amazon',
  [Marketplace.LAZADA]: 'Lazada',
};

export const MARKETPLACE_COLORS: Record<Marketplace, string> = {
  [Marketplace.SHOPEE]: '#EE4D2D',
  [Marketplace.TOKOPEDIA]: '#00AA5B',
  [Marketplace.AMAZON]: '#FF9900',
  [Marketplace.LAZADA]: '#0F0F96',
};

export const ALLOWED_REDIRECT_DOMAINS = [
  'shopee.co.id',
  'tokopedia.com',
  'amazon.com',
  'lazada.co.id',
];

export function isSafeRedirectUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ALLOWED_REDIRECT_DOMAINS.some(
      (domain) =>
        parsed.hostname === domain || parsed.hostname.endsWith(`.${domain}`),
    );
  } catch {
    return false;
  }
}

// ─────────────────────────────────────
// STRING UTILS
// ─────────────────────────────────────

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

// ─────────────────────────────────────
// DATE UTILS
// ─────────────────────────────────────

export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const diff = Date.now() - d.getTime();
  const minutes = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / 86_400_000);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString('id-ID');
}

export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions,
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  });
}
