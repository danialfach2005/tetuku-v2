import { describe, it, expect } from 'vitest';

// Mock implementation of Recommendation Engine
const getRecommendations = (userId: string, history: string[]) => {
  if (!userId) throw new Error("Invalid user ID");
  if (history.length === 0) return ['popular-1', 'popular-2']; // Cold start
  
  if (history.includes('electronics')) {
    return ['laptop-xyz', 'headphones-abc'];
  }
  return ['generic-1', 'generic-2'];
};

describe('Recommendation Engine', () => {
  describe('getRecommendations', () => {
    it('should return personalized recommendations based on history', () => {
      const recs = getRecommendations('user-123', ['electronics']);
      expect(recs).toContain('laptop-xyz');
    });

    it('should handle cold start (empty history) with popular items', () => {
      const recs = getRecommendations('user-123', []);
      expect(recs).toEqual(['popular-1', 'popular-2']);
    });

    it('should throw error for invalid or missing user ID (Security/Edge Case)', () => {
      expect(() => getRecommendations('', [])).toThrow("Invalid user ID");
    });
    
    it('should handle extremely long history arrays (Performance edge case)', () => {
      const longHistory = new Array(10000).fill('electronics');
      const start = performance.now();
      const recs = getRecommendations('user-123', longHistory);
      const duration = performance.now() - start;
      
      expect(recs).toContain('laptop-xyz');
      expect(duration).toBeLessThan(50); // should be fast
    });
  });
});
