// ─────────────────────────────────────
// ENUMS
// ─────────────────────────────────────

export enum Marketplace {
  SHOPEE = 'SHOPEE',
  TOKOPEDIA = 'TOKOPEDIA',
  AMAZON = 'AMAZON',
  LAZADA = 'LAZADA',
}

// ─────────────────────────────────────
// PRODUCT TYPES
// ─────────────────────────────────────

export interface NormalizedProduct {
  id: string;
  title: string;
  description?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  imageUrl: string;
  images?: string[];
  rating: number;
  reviewCount: number;
  soldCount?: number;
  marketplace: Marketplace;
  originalUrl: string;
  affiliateUrl?: string;
  shopName?: string;
  location?: string;
  inStock: boolean;
  discount?: number;
}

export interface SearchFilters {
  q: string;
  marketplace?: Marketplace | Marketplace[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'popularity';
  page?: number;
  limit?: number;
}

export interface ProductSearchResult {
  products: NormalizedProduct[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface ProductDetail extends NormalizedProduct {
  specifications?: Record<string, string>;
  category?: string;
  tags?: string[];
}
