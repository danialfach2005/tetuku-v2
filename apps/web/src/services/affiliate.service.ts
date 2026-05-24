import { TrackingRepository } from '../repositories/tracking.repository';
import { ProductRepository } from '../repositories/product.repository';
import { analyzeFraud } from '../modules/tracking/fraud';

export const AffiliateService = {
  /**
   * Processes an incoming affiliate click.
   * Runs anti-fraud checks and logs the click before redirection.
   */
  async processClick(productId: string, trackingId: string, ipHash: string, userAgent: string) {
    const product = await ProductRepository.getProductById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    // Anti-fraud check
    const recentClicks = await TrackingRepository.getRecentClicksByIp(ipHash);
    
    const clickContext = {
      ipHash,
      userAgent,
      timestamp: Date.now()
    };
    
    // Convert DB clicks to Fraud module format
    const history = recentClicks.map(c => ({
      ipHash: c.ip_hash,
      userAgent: c.user_agent,
      timestamp: new Date(c.created_at).getTime()
    }));

    const fraudAnalysis = analyzeFraud(clickContext, history);

    // Log the click regardless, but flag it if fraudulent
    await TrackingRepository.logClick({
      product_id: productId,
      tracking_id: trackingId,
      ip_hash: ipHash,
      user_agent: userAgent,
      is_fraud: fraudAnalysis.isFraud
    });

    if (fraudAnalysis.isFraud) {
      console.warn(`Fraudulent click detected: ${fraudAnalysis.reason}`);
      // Depending on business logic, we might still redirect but not pay out, 
      // or we might block the redirect entirely. Let's redirect but it's flagged in DB.
    }

    // Return the actual marketplace URL to redirect to
    return product.base_url; // Assuming base_url is the direct marketplace affiliate link
  }
};
