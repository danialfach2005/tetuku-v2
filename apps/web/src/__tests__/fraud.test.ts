import { describe, it, expect } from 'vitest';
import { analyzeFraud } from '../modules/tracking/fraud';

describe('Anti-Fraud Logic', () => {
  describe('analyzeFraud', () => {
    it('should flag clean clicks as non-fraudulent', () => {
      const result = analyzeFraud(
        { ipHash: 'hash1', userAgent: 'Mozilla', timestamp: Date.now() }, 
        []
      );
      expect(result.isFraud).toBe(false);
    });

    it('should flag high-velocity clicks from the same IP (Bot Behavior)', () => {
      const now = Date.now();
      const history = new Array(5).fill(null).map(() => ({ 
        ipHash: 'hash-spammer', 
        userAgent: 'Mozilla',
        timestamp: now - 100 
      }));
      
      const result = analyzeFraud(
        { ipHash: 'hash-spammer', userAgent: 'Mozilla', timestamp: now }, 
        history
      );
      expect(result.isFraud).toBe(true);
      expect(result.reason).toContain('High velocity');
    });

    it('should flag known bot user agents instantly (Security)', () => {
      const result = analyzeFraud(
        { ipHash: 'hash2', userAgent: 'Googlebot/2.1', timestamp: Date.now() }, 
        []
      );
      expect(result.isFraud).toBe(true);
      expect(result.reason).toBe('Bot User-Agent');
    });

    it('should handle missing IP hash gracefully', () => {
      const result = analyzeFraud(
        { ipHash: '', userAgent: 'Mozilla', timestamp: Date.now() }, 
        []
      );
      expect(result.isFraud).toBe(true);
      expect(result.reason).toBe('Missing IP Hash');
    });
  });
});
