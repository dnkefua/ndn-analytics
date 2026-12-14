/**
 * Central affiliate code registry
 *
 * HOW TO UPDATE:
 *   1. Register on each platform (run: node scripts/openAffiliateRegistrations.js)
 *   2. Once approved, paste your real code into the `code` field below
 *   3. Set `registered: true`
 *   4. Run: node scripts/seedAIProducts.js   (to sync to Firestore)
 *   5. Commit + push — the site updates automatically
 *
 * PAYOUT SCHEDULE (all monthly, auto-transfer after threshold):
 *   PartnerStack → PayPal or bank, Net-30, min $25
 *   Impact       → Bank or PayPal, configurable, min $10
 *   Direct       → varies per vendor (see notes)
 */

export interface AffiliateCodeEntry {
  platform: string;
  registered: boolean;
  code: string | null;          // null = not registered yet
  registrationUrl: string;
  dashboardUrl: string;
  paramKey: string;             // URL query param key this platform uses
  notes: string;
}

const AFFILIATE_CODES: Record<string, AffiliateCodeEntry> = {

  // ── PartnerStack (covers: Jasper AI, Copy.ai, Synthesia, Zapier, Make) ──────
  partnerstack: {
    platform: 'PartnerStack',
    registered: false,
    code: null,                 // ← paste your PartnerStack partner ID here
    registrationUrl: 'https://app.partnerstack.com/applications/apply/jasper',
    dashboardUrl: 'https://app.partnerstack.com',
    paramKey: 'fpr',
    notes: 'One account; search each vendor individually inside the dashboard. ' +
           'Each program gives you a unique link—update per-product below.',
  },

  // ── Impact (covers: Otter.ai, Descript, Mixpanel) ─────────────────────────
  impact: {
    platform: 'Impact',
    registered: false,
    code: null,                 // ← paste your Impact partner ID / SID here
    registrationUrl: 'https://app.impact.com/secure/advertiser/signup.ihtml',
    dashboardUrl: 'https://app.impact.com',
    paramKey: 'irclickid',
    notes: 'Search each vendor in the Impact marketplace after account creation.',
  },

  // ── Individual programs ────────────────────────────────────────────────────
  notion: {
    platform: 'Notion Affiliate (via Notion directly)',
    registered: false,
    code: null,                 // ← Notion will assign a slug like "yourname24"
    registrationUrl: 'https://affiliate.notion.so',
    dashboardUrl: 'https://affiliate.notion.so/dashboard',
    paramKey: 'via',            // notion uses ?via=yourcode
    notes: '50% commission on first year. Approval ~1–3 days. ' +
           'Your link will be: https://affiliate.notion.so/YOUR_CODE',
  },

  supabase: {
    platform: 'Supabase Affiliates',
    registered: false,
    code: null,                 // ← paste your Supabase referral slug
    registrationUrl: 'https://supabase.com/partners/affiliates',
    dashboardUrl: 'https://supabase.com/dashboard/account/affiliate',
    paramKey: 'ref',
    notes: '20% commission on first year. Uses ?ref=YOUR_CODE',
  },

  surferseo: {
    platform: 'Surfer SEO Affiliate',
    registered: false,
    code: null,                 // ← paste your Surfer fp_ref code
    registrationUrl: 'https://surferseo.com/affiliate-program',
    dashboardUrl: 'https://surferseo.partnerstack.com',
    paramKey: 'fp_ref',
    notes: '25% recurring. Actually runs on PartnerStack but separate program.',
  },

  vercel: {
    platform: 'Vercel Partner Program',
    registered: false,
    code: null,                 // ← Vercel assigns a partner ID
    registrationUrl: 'https://vercel.com/partners',
    dashboardUrl: 'https://vercel.com/dashboard/partners',
    paramKey: 'ref',
    notes: 'Partner program — may require a brief application review.',
  },

  retool: {
    platform: 'Retool Partner',
    registered: false,
    code: null,                 // ← paste Retool partner code
    registrationUrl: 'https://retool.com/partners',
    dashboardUrl: 'https://partners.retool.com',
    paramKey: 'ref',
    notes: '20% commission first year. B2B — higher conversion rate.',
  },

  // ── Google Cloud (CJ Affiliate) ────────────────────────────────────────────
  gcp: {
    platform: 'Google Cloud Affiliate (via CJ Affiliate)',
    registered: false,
    code: null,                 // ← paste your CJ Affiliate publisher ID / tracking code
    registrationUrl: 'https://cloud.google.com/affiliate-program',
    dashboardUrl: 'https://members.cj.com',
    paramKey: 'utm_source',   // GCP uses standard UTM — CJ injects its own click IDs
    notes: 'Tiered commissions, no cap. Gives audience $350 free trial (vs $300 standard). ' +
           'Apply via CJ Affiliate. Approval is website-content-reviewed.',
  },

  // ── Diaspora Remittances & Travel (The Diaspora App & AfriPath) ────────────
  wise: {
    platform: 'Wise Affiliate Program (via Partnerize)',
    registered: false,
    code: null,
    registrationUrl: 'https://wise.com/gb/affiliate-program/',
    dashboardUrl: 'https://console.partnerize.com',
    paramKey: 'ref',
    notes: '£10 personal / £50+ business per qualifying cross-currency transfer. Ideal for The Diaspora App & AfriPath.',
  },

  worldremit: {
    platform: 'WorldRemit Affiliate (via CJ / FlexOffers)',
    registered: false,
    code: null,
    registrationUrl: 'https://www.worldremit.com/en/about-us/affiliates',
    dashboardUrl: 'https://members.cj.com',
    paramKey: 'ref',
    notes: 'Approx. £30 CPA per qualifying first transfer to Africa & diaspora corridors.',
  },

  remitly: {
    platform: 'Remitly Affiliate / Global Ambassador (via Impact)',
    registered: false,
    code: null,
    registrationUrl: 'https://www.remitly.com/us/en/ambassador',
    dashboardUrl: 'https://app.impact.com',
    paramKey: 'irclickid',
    notes: '$5–$20+ CPA per first-time transfer (higher in Global Ambassador tier).',
  },

  lemfi: {
    platform: 'LemFi Diaspora Ambassador Program',
    registered: false,
    code: null,
    registrationUrl: 'https://lemfi.com/en-us/referral',
    dashboardUrl: 'https://lemfi.com',
    paramKey: 'ref',
    notes: 'High-converting African diaspora remittance corridors (Cameroon, Nigeria, Ghana, Kenya).',
  },

  airalo: {
    platform: 'Airalo eSIM Affiliate (via Impact / CJ)',
    registered: false,
    code: null,
    registrationUrl: 'https://www.airalo.com/partner-with-us/affiliate-partners',
    dashboardUrl: 'https://app.impact.com',
    paramKey: 'irclickid',
    notes: '10%+ commission on new eSIM data packs for diaspora travelers & AfriPath users.',
  },

  // ── Crypto P2P Exchanges & Hardware Wallets (NDN P2P Scanner) ──────────────
  okx: {
    platform: 'OKX Affiliate Program',
    registered: false,
    code: null,
    registrationUrl: 'https://www.okx.com/affiliates',
    dashboardUrl: 'https://www.okx.com/affiliates',
    paramKey: 'channelId',
    notes: '40%–50% lifetime recurring trading-fee rev-share. Strong P2P liquidity.',
  },

  bybit: {
    platform: 'Bybit Affiliate Program',
    registered: false,
    code: null,
    registrationUrl: 'https://affiliates.bybit.com',
    dashboardUrl: 'https://affiliates.bybit.com',
    paramKey: 'affiliate_id',
    notes: 'Up to 50% trading-fee rev-share + deposit CPA tiers.',
  },

  binance: {
    platform: 'Binance Affiliate Program',
    registered: false,
    code: null,
    registrationUrl: 'https://www.binance.com/en/activity/affiliate',
    dashboardUrl: 'https://www.binance.com/en/activity/affiliate',
    paramKey: 'ref',
    notes: '40%–50% spot/futures trading-fee rev-share. High match for NDN P2P Scanner.',
  },

  ledger: {
    platform: 'Ledger Hardware Wallet Affiliate',
    registered: false,
    code: null,
    registrationUrl: 'https://affiliate.ledger.com',
    dashboardUrl: 'https://affiliate.ledger.com',
    paramKey: 'r',
    notes: '10%–15% per hardware wallet sale; ideal security recommendation inside NDN P2P Scanner.',
  },

  // ── High-Ticket SaaS, Business Stack & Education ───────────────────────────
  shopify: {
    platform: 'Shopify Affiliate Program (via Impact)',
    registered: false,
    code: null,
    registrationUrl: 'https://www.shopify.com/affiliates',
    dashboardUrl: 'https://app.impact.com',
    paramKey: 'irclickid',
    notes: '$150+ bounty per paid merchant signup. Bundle into The Diaspora App business onboarding.',
  },

  hostinger: {
    platform: 'Hostinger Affiliate Program',
    registered: false,
    code: null,
    registrationUrl: 'https://www.hostinger.com/affiliates',
    dashboardUrl: 'https://www.hostinger.com/affiliates',
    paramKey: 'REFERRALCODE',
    notes: '40%–60% commission ($50–$150+ per annual plan) for SME websites.',
  },

  coursera: {
    platform: 'Coursera Affiliate Program (via Impact)',
    registered: false,
    code: null,
    registrationUrl: 'https://about.coursera.org/affiliates/',
    dashboardUrl: 'https://app.impact.com',
    paramKey: 'irclickid',
    notes: '15%–45% commission on courses/specializations. Natural fit for AfriPath applicants.',
  },

  nordvpn: {
    platform: 'NordVPN Affiliate Program (via Impact / CJ)',
    registered: false,
    code: null,
    registrationUrl: 'https://nordvpn.com/affiliate/',
    dashboardUrl: 'https://app.impact.com',
    paramKey: 'aff_id',
    notes: '40%–100% initial signup + 30% renewal recurring commission.',
  },

  elevenlabs: {
    platform: 'ElevenLabs Affiliate Program (via PartnerStack)',
    registered: false,
    code: null,
    registrationUrl: 'https://elevenlabs.io/affiliates',
    dashboardUrl: 'https://app.partnerstack.com',
    paramKey: 'pscd',
    notes: '22% recurring monthly commission on AI voice/audio subscriptions.',
  },

  make: {
    platform: 'Make.com Automation Affiliate (via PartnerStack)',
    registered: false,
    code: null,
    registrationUrl: 'https://www.make.com/en/partners-directory/affiliate',
    dashboardUrl: 'https://app.partnerstack.com',
    paramKey: 'pc',
    notes: '20% recurring commission for 24 months on workflow automation plans.',
  },

  systeme: {
    platform: 'Systeme.io Affiliate Program',
    registered: false,
    code: null,
    registrationUrl: 'https://systeme.io/affiliate-program',
    dashboardUrl: 'https://systeme.io/dashboard',
    paramKey: 'sa',
    notes: '60% lifetime recurring commissions on funnel/email marketing plans.',
  },
};

export default AFFILIATE_CODES;

/**
 * Build an affiliate URL for a product.
 * Falls back to UTM-only if the code is not yet registered.
 */
export function buildAffiliateUrl(
  baseAffiliateUrl: string,
  programKey: keyof typeof AFFILIATE_CODES | string,
  fallbackUtm: string,
): string {
  const entry = AFFILIATE_CODES[programKey];
  const campaign = fallbackUtm || 'aitools';

  // Not yet registered — use UTM tracking only (no commission, but analytics work)
  if (!entry || !entry.registered || !entry.code) {
    const url = new URL(baseAffiliateUrl);
    url.searchParams.set('utm_source', 'ndnanalytics');
    url.searchParams.set('utm_medium', 'affiliate_pending');
    url.searchParams.set('utm_campaign', campaign);
    return url.toString();
  }

  // Registered — inject real referral code
  const url = new URL(baseAffiliateUrl);
  url.searchParams.set(entry.paramKey, entry.code);
  url.searchParams.set('utm_source', 'ndnanalytics');
  url.searchParams.set('utm_medium', 'affiliate');
  url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}

/** Returns all unregistered programs — used by the registration launch script */
export function getPendingRegistrations(): AffiliateCodeEntry[] {
  return Object.values(AFFILIATE_CODES).filter(e => !e.registered);
}

/** Returns all registered programs — for dashboard/reporting */
export function getActivePrograms(): AffiliateCodeEntry[] {
  return Object.values(AFFILIATE_CODES).filter(e => e.registered && e.code);
}
