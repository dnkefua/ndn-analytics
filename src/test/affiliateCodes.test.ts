import { describe, it, expect } from 'vitest';
import AFFILIATE_CODES, {
  buildAffiliateUrl,
  getActivePrograms,
  getPendingRegistrations,
} from '../lib/affiliateCodes';

describe('affiliateCodes registry', () => {
  it('contains core SaaS, diaspora remittance, travel, and crypto programs with valid HTTPS URLs', () => {
    const requiredKeys = [
      'partnerstack',
      'impact',
      'notion',
      'gcp',
      'wise',
      'worldremit',
      'remitly',
      'airalo',
      'okx',
      'bybit',
      'binance',
      'ledger',
      'shopify',
      'coursera',
      'systeme',
    ];

    for (const key of requiredKeys) {
      const entry = AFFILIATE_CODES[key];
      expect(entry, `Missing affiliate entry: ${key}`).toBeDefined();
      expect(entry.registrationUrl.startsWith('https://')).toBe(true);
      expect(entry.dashboardUrl.startsWith('https://')).toBe(true);
      expect(entry.paramKey.length).toBeGreaterThan(0);
    }
  });

  it('builds UTM-tracked pending URLs when a program is not registered yet', () => {
    const url = new URL(buildAffiliateUrl('https://wise.com/us', 'wise', 'diaspora'));
    expect(url.searchParams.get('utm_source')).toBe('ndnanalytics');
    expect(url.searchParams.get('utm_medium')).toBe('affiliate_pending');
    expect(url.searchParams.get('utm_campaign')).toBe('diaspora');
    expect(url.searchParams.get('ref')).toBeNull();
  });

  it('defaults campaign to aitools when fallbackUtm is empty', () => {
    const url = new URL(buildAffiliateUrl('https://cloud.google.com', 'gcp', ''));
    expect(url.searchParams.get('utm_campaign')).toBe('aitools');
  });

  it('injects referral code when a program is marked registered', () => {
    const original = { ...AFFILIATE_CODES.wise };
    try {
      AFFILIATE_CODES.wise.registered = true;
      AFFILIATE_CODES.wise.code = 'ndn-test-123';

      const url = new URL(buildAffiliateUrl('https://wise.com/us', 'wise', 'diaspora'));
      expect(url.searchParams.get('ref')).toBe('ndn-test-123');
      expect(url.searchParams.get('utm_medium')).toBe('affiliate');
      expect(getActivePrograms().some((p) => p.platform === original.platform)).toBe(true);
    } finally {
      AFFILIATE_CODES.wise.registered = original.registered;
      AFFILIATE_CODES.wise.code = original.code;
    }
  });

  it('reports pending registrations', () => {
    expect(getPendingRegistrations().length).toBeGreaterThanOrEqual(15);
  });
});
