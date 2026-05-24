/**
 * Ranking AI Engine
 * Purpose: Determines product placement to maximize profit and user engagement.
 * Algorithm computes a score based on real-time factors.
 */

export interface ProductMetrics {
  ctr: number;           // Click Through Rate (0.0 to 1.0)
  cvr: number;           // Conversion Rate (0.0 to 1.0)
  commission: number;    // Estimated commission in USD
  popularity: number;    // Base popularity score (0 to 100)
}

/**
 * Weights for the scoring algorithm.
 * In a real-world scenario, these would be fine-tuned via ML models.
 */
const WEIGHTS = {
  ctr: 0.3,
  cvr: 0.4,
  commission: 0.2,
  popularity: 0.1
};

export const calculateProfitScore = (metrics: ProductMetrics): number => {
  // Normalize commission assuming $100 is maximum standard payout
  const normalizedCommission = Math.min(metrics.commission / 100, 1.0);
  
  // Normalize popularity
  const normalizedPopularity = Math.min(metrics.popularity / 100, 1.0);

  const score = (
    (metrics.ctr * WEIGHTS.ctr) +
    (metrics.cvr * WEIGHTS.cvr) +
    (normalizedCommission * WEIGHTS.commission) +
    (normalizedPopularity * WEIGHTS.popularity)
  );

  return score; // Returns a score between 0.0 and 1.0
};

export const rankProducts = <T extends { id: string; metrics: ProductMetrics }>(products: T[]) => {
  return [...products]
    .map(p => ({ ...p, score: calculateProfitScore(p.metrics) }))
    .sort((a, b) => b.score - a.score);
};
