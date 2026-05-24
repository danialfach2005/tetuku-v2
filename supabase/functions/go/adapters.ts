// Marketplace Adapters for Server-Side Affiliate Link Generation
// Runs in Deno (Supabase Edge Functions)

export interface MarketplaceAdapter {
  marketplace: string;
  generateAffiliateLink(originalUrl: string): string;
}

export class ShopeeAdapter implements MarketplaceAdapter {
  marketplace = 'SHOPEE';

  generateAffiliateLink(originalUrl: string): string {
    const affiliateId = Deno.env.get('SHOPEE_AFFILIATE_ID');
    if (!affiliateId) {
      console.warn('SHOPEE_AFFILIATE_ID is not set. Returning original URL.');
      return originalUrl;
    }

    try {
      const url = new URL(originalUrl);
      // Example Shopee logic: append af_siteid and af_click_lookback
      url.searchParams.set('af_siteid', affiliateId);
      url.searchParams.set('af_click_lookback', '7d');
      return url.toString();
    } catch {
      return originalUrl;
    }
  }
}

export class TokopediaAdapter implements MarketplaceAdapter {
  marketplace = 'TOKOPEDIA';

  generateAffiliateLink(originalUrl: string): string {
    const affiliateId = Deno.env.get('TOKOPEDIA_KEY');
    if (!affiliateId) {
      console.warn('TOKOPEDIA_KEY is not set. Returning original URL.');
      return originalUrl;
    }

    try {
      const url = new URL(originalUrl);
      // Example Tokopedia logic: append aff_unique_id
      url.searchParams.set('aff_unique_id', affiliateId);
      return url.toString();
    } catch {
      return originalUrl;
    }
  }
}

export class AmazonAdapter implements MarketplaceAdapter {
  marketplace = 'AMAZON';

  generateAffiliateLink(originalUrl: string): string {
    const amazonTag = Deno.env.get('AMAZON_TAG');
    if (!amazonTag) {
      console.warn('AMAZON_TAG is not set. Returning original URL.');
      return originalUrl;
    }

    try {
      const url = new URL(originalUrl);
      // Example Amazon logic: append tag
      url.searchParams.set('tag', amazonTag);
      return url.toString();
    } catch {
      return originalUrl;
    }
  }
}

export class LazadaAdapter implements MarketplaceAdapter {
  marketplace = 'LAZADA';

  generateAffiliateLink(originalUrl: string): string {
    const lazadaId = Deno.env.get('LAZADA_AFFILIATE_ID');
    if (!lazadaId) {
      console.warn('LAZADA_AFFILIATE_ID is not set. Returning original URL.');
      return originalUrl;
    }

    try {
      const url = new URL(originalUrl);
      // Example Lazada logic
      url.searchParams.set('aff_id', lazadaId);
      return url.toString();
    } catch {
      return originalUrl;
    }
  }
}

export class MarketplaceFactory {
  private static adapters = new Map<string, MarketplaceAdapter>([
    ['SHOPEE', new ShopeeAdapter()],
    ['TOKOPEDIA', new TokopediaAdapter()],
    ['AMAZON', new AmazonAdapter()],
    ['LAZADA', new LazadaAdapter()],
  ]);

  static getAdapter(marketplace: string): MarketplaceAdapter | undefined {
    return this.adapters.get(marketplace.toUpperCase());
  }
}
