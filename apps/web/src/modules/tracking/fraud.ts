/**
 * Anti-Fraud Detection Engine
 * Purpose: Blocks bots and invalid traffic from skewing tracking metrics.
 */

export interface ClickContext {
  ipHash: string;
  userAgent: string;
  timestamp: number;
}

const VELOCITY_THRESHOLD_MS = 1000; // 1 second
const MAX_CLICKS_PER_IP = 5;

/**
 * Evaluates whether an incoming click is fraudulent based on historical context.
 */
export const analyzeFraud = (currentClick: ClickContext, recentClicks: ClickContext[]): { isFraud: boolean; reason?: string } => {
  if (!currentClick.ipHash) {
    return { isFraud: true, reason: 'Missing IP Hash' };
  }

  // Velocity Check: How many clicks from this IP in the last second?
  const rapidClicks = recentClicks.filter(c => 
    c.ipHash === currentClick.ipHash && 
    (currentClick.timestamp - c.timestamp) < VELOCITY_THRESHOLD_MS
  );

  if (rapidClicks.length >= MAX_CLICKS_PER_IP) {
    return { isFraud: true, reason: 'High velocity (Rate Limited)' };
  }

  // Basic bot user-agent detection
  const lowerUA = currentClick.userAgent.toLowerCase();
  if (lowerUA.includes('bot') || lowerUA.includes('crawler') || lowerUA.includes('spider')) {
    return { isFraud: true, reason: 'Bot User-Agent' };
  }

  return { isFraud: false };
};
