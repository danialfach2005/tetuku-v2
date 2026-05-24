import { Marketplace } from './product';

// ─────────────────────────────────────
// AFFILIATE TYPES
// ─────────────────────────────────────

export interface AffiliateLink {
  id: string;
  trackingId: string;
  originalUrl: string;
  affiliateUrl: string;
  marketplace: Marketplace;
  productId: string;
  userId: string;
  createdAt: string;
  clickCount: number;
}

export interface GenerateAffiliateLinkDto {
  originalUrl: string;
  marketplace: Marketplace;
  productId: string;
}

export interface AffiliateLinkResponse {
  trackingUrl: string;
  affiliateLink: AffiliateLink;
}
