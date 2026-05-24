import { describe, it, expect } from 'vitest';
import { calculateProfitScore, rankProducts } from '../modules/ai/ranking';

describe('AI Ranking Engine', () => {
  describe('calculateProfitScore', () => {
    it('should calculate profit score based on CTR, CVR, Commission, and Popularity', () => {
      const score = calculateProfitScore({ ctr: 0.1, cvr: 0.05, commission: 50, popularity: 80 });
      expect(score).toBeGreaterThan(0);
      
      const highConversionScore = calculateProfitScore({ ctr: 0.1, cvr: 0.1, commission: 50, popularity: 80 });
      expect(highConversionScore).toBeGreaterThan(score);
    });

    it('should normalize huge commissions appropriately (Edge Case)', () => {
      const normalComm = calculateProfitScore({ ctr: 0.1, cvr: 0.05, commission: 100, popularity: 80 });
      const hugeComm = calculateProfitScore({ ctr: 0.1, cvr: 0.05, commission: 5000, popularity: 80 });
      // Because we cap commission normalization at 1.0 (assuming $100 max standard payout)
      expect(hugeComm).toBe(normalComm);
    });
  });

  describe('rankProducts', () => {
    it('should correctly sort products by ranking score descending', () => {
      const products = [
        { id: '1', metrics: { ctr: 0.01, cvr: 0.01, commission: 10, popularity: 10 } },
        { id: '2', metrics: { ctr: 0.50, cvr: 0.20, commission: 80, popularity: 90 } }, // Best
        { id: '3', metrics: { ctr: 0.10, cvr: 0.05, commission: 30, popularity: 50 } }
      ];
      const sorted = rankProducts(products);
      expect(sorted[0].id).toBe('2');
      expect(sorted[1].id).toBe('3');
      expect(sorted[2].id).toBe('1');
    });

    it('should handle empty product list (Edge Case)', () => {
      expect(rankProducts([])).toEqual([]);
    });
  });
});
