import { NormalizedProduct, Marketplace } from './product';

// ─────────────────────────────────────
// WISHLIST TYPES
// ─────────────────────────────────────

export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  marketplace: Marketplace;
  productData: NormalizedProduct;
  addedAt: string;
}

export interface AddToWishlistDto {
  productId: string;
  marketplace: Marketplace;
  productData: NormalizedProduct;
}
