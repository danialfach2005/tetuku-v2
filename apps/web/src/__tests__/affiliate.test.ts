import { describe, it, expect } from 'vitest';
import { generateAffiliateLink } from '../modules/affiliate/generator';

describe('Affiliate Link Generator', () => {
  describe('generateAffiliateLink', () => {
    const baseUrl = 'https://tetuku.com';

    it('should generate a correctly formatted link', () => {
      const link = generateAffiliateLink(baseUrl, 'prod-1', 'track123');
      expect(link).toBe('https://tetuku.com/api/redirect?p=prod-1&t=track123');
    });

    it('should throw an error if productId is missing', () => {
      expect(() => generateAffiliateLink(baseUrl, '', 'track123')).toThrow();
    });

    it('should throw an error if trackingId is missing', () => {
      expect(() => generateAffiliateLink(baseUrl, 'prod-1', '')).toThrow();
    });

    it('should prevent basic XSS/Injection in tracking ID (Security)', () => {
      // The Zod schema requires alphanumeric dashes/underscores only
      expect(() => generateAffiliateLink(baseUrl, 'prod-1', '<script>alert(1)</script>')).toThrow();
    });
  });
});
