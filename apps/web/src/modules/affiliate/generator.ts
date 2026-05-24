import { z } from 'zod';

export const TrackingParamsSchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  trackingId: z.string()
    .min(1, "Tracking ID is required")
    .regex(/^[a-zA-Z0-9-_]+$/, "Tracking ID must be alphanumeric (no special characters/XSS)"),
});

/**
 * Generates an affiliate link for a given product and user tracking ID.
 */
export const generateAffiliateLink = (baseUrl: string, productId: string, trackingId: string): string => {
  // Validate inputs to prevent injection attacks
  TrackingParamsSchema.parse({ productId, trackingId });

  const url = new URL('/api/redirect', baseUrl);
  url.searchParams.set('p', productId);
  url.searchParams.set('t', trackingId);

  return url.toString();
};
