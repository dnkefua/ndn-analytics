import AFFILIATE_CODES, { buildAffiliateUrl } from './affiliateCodes';
import STATIC_PRODUCTS from './aiProductsData';

export type DealCategory = 'diaspora' | 'crypto' | 'business' | 'education';

export interface PartnerOffer {
  slug: string;
  programKey: string;
  name: string;
  tagline: string;
  description: string;
  baseUrl: string;
  category: DealCategory;
  badge: string;
  appTieIn: string;
  ctaLabel: string;
}

export interface CorporateMobileApp {
  id: string;
  name: string;
  packageId: string;
  category: string;
  summary: string;
  websiteUrl: string;
  privacyPath: string;
  deletionPath: string;
}

export const PARTNER_OFFERS: PartnerOffer[] = [
  // ── Diaspora Remittances & Travel ──────────────────────────────────────────
  {
    slug: 'wise',
    programKey: 'wise',
    name: 'Wise',
    tagline: 'Multi-currency accounts & mid-market transfers across 160+ countries',
    description:
      'Send money home or open a multi-currency business account with transparent low fees and real exchange rates.',
    baseUrl: 'https://wise.com/',
    category: 'diaspora',
    badge: 'Top Remittance Pick',
    appTieIn: 'Recommended for The Diaspora App & AfriPath users',
    ctaLabel: 'Open Wise Account',
  },
  {
    slug: 'worldremit',
    programKey: 'worldremit',
    name: 'WorldRemit',
    tagline: 'Fast mobile money & bank transfers to Africa',
    description:
      'Send funds directly to MTN MoMo, Orange Money, M-Pesa, bank accounts, and cash pickup locations across Africa.',
    baseUrl: 'https://www.worldremit.com/',
    category: 'diaspora',
    badge: 'Mobile Money Ready',
    appTieIn: 'Diaspora UAE / UK / US to Africa corridors',
    ctaLabel: 'Check Transfer Rates',
  },
  {
    slug: 'remitly',
    programKey: 'remitly',
    name: 'Remitly',
    tagline: 'Express international transfers with delivery guarantees',
    description:
      'Trusted remittance platform offering express delivery and promotional first-transfer exchange rates worldwide.',
    baseUrl: 'https://www.remitly.com/',
    category: 'diaspora',
    badge: 'Fast Payout',
    appTieIn: 'Featured in The Diaspora App Money Hub',
    ctaLabel: 'Send with Remitly',
  },
  {
    slug: 'lemfi',
    programKey: 'lemfi',
    name: 'LemFi',
    tagline: 'Zero-fee remittance corridors built for African diaspora communities',
    description:
      'Competitive rates for transfers to Cameroon, Nigeria, Ghana, Kenya, and more from the US, UK, Canada, and Europe.',
    baseUrl: 'https://lemfi.com/',
    category: 'diaspora',
    badge: 'Diaspora Specialist',
    appTieIn: 'Tailored for African diaspora corridors',
    ctaLabel: 'Explore LemFi',
  },
  {
    slug: 'airalo',
    programKey: 'airalo',
    name: 'Airalo eSIM',
    tagline: 'Instant travel data eSIMs in 200+ countries — skip airport SIM lines',
    description:
      'Install a local or regional data eSIM before you land in Africa, the UAE, Europe, or North America without roaming shock.',
    baseUrl: 'https://www.airalo.com/',
    category: 'diaspora',
    badge: 'Travel Essential',
    appTieIn: 'Paired with The Diaspora App & AfriPath mobility',
    ctaLabel: 'Get Travel eSIM',
  },

  // ── Crypto P2P Analytics & Hardware Security ───────────────────────────────
  {
    slug: 'okx',
    programKey: 'okx',
    name: 'OKX',
    tagline: 'Deep P2P liquidity and institutional-grade market tools',
    description:
      'Global digital asset exchange with active P2P markets, low trading fees, and advanced order-book depth.',
    baseUrl: 'https://www.okx.com/',
    category: 'crypto',
    badge: 'High P2P Liquidity',
    appTieIn: 'Compatible with NDN P2P Scanner market monitoring',
    ctaLabel: 'View OKX Markets',
  },
  {
    slug: 'bybit',
    programKey: 'bybit',
    name: 'Bybit',
    tagline: 'Fast execution engine for spot, P2P, and derivatives markets',
    description:
      'High-liquidity exchange widely used by global traders for P2P settlement, API trading, and portfolio analytics.',
    baseUrl: 'https://www.bybit.com/',
    category: 'crypto',
    badge: 'Trader Favorite',
    appTieIn: 'Tracked alongside NDN P2P Scanner analytics',
    ctaLabel: 'Explore Bybit',
  },
  {
    slug: 'binance',
    programKey: 'binance',
    name: 'Binance',
    tagline: 'World’s largest P2P & spot crypto liquidity marketplace',
    description:
      'Access deep fiat-to-crypto P2P order books across AED, XAF, USD, EUR, and 100+ local payment rails.',
    baseUrl: 'https://www.binance.com/',
    category: 'crypto',
    badge: 'Global Leader',
    appTieIn: 'Primary order-book reference for NDN P2P Scanner',
    ctaLabel: 'Visit Binance',
  },
  {
    slug: 'ledger',
    programKey: 'ledger',
    name: 'Ledger Hardware Wallets',
    tagline: 'Offline self-custody protection for digital assets',
    description:
      'Keep private keys offline on certified Secure Element hardware devices rather than leaving long-term holdings on exchanges.',
    baseUrl: 'https://shop.ledger.com/',
    category: 'crypto',
    badge: 'Self-Custody',
    appTieIn: 'Security standard for NDN P2P Scanner & Web3 users',
    ctaLabel: 'Shop Ledger Official',
  },

  // ── AI, Cloud & Business Launch Stack ──────────────────────────────────────
  {
    slug: 'shopify',
    programKey: 'shopify',
    name: 'Shopify',
    tagline: 'Launch an online store for your restaurant, brand, or diaspora shop',
    description:
      'All-in-one e-commerce store, payments, inventory, and social commerce toolkit for growing businesses.',
    baseUrl: 'https://www.shopify.com/',
    category: 'business',
    badge: 'SME Launch Stack',
    appTieIn: 'Recommended for merchants on The Diaspora App',
    ctaLabel: 'Start Shopify Trial',
  },
  {
    slug: 'hostinger',
    programKey: 'hostinger',
    name: 'Hostinger',
    tagline: 'Affordable high-speed hosting & business email domains',
    description:
      'Launch fast business websites, custom domain emails, and landing pages at startup-friendly pricing.',
    baseUrl: 'https://www.hostinger.com/',
    category: 'business',
    badge: 'Best Budget Hosting',
    appTieIn: 'Quick website launch for diaspora SMEs',
    ctaLabel: 'View Hostinger Plans',
  },
  {
    slug: 'google-cloud',
    programKey: 'gcp',
    name: 'Google Cloud Platform',
    tagline: 'Vertex AI, BigQuery, Cloud Run & Firebase at enterprise scale',
    description:
      'The cloud infrastructure powering NDN Analytics products — claim free trial credits to deploy AI & data pipelines.',
    baseUrl: 'https://cloud.google.com/',
    category: 'business',
    badge: 'Powers NDN',
    appTieIn: 'Core infrastructure behind NDN Analytics Inc.',
    ctaLabel: 'Start on Google Cloud',
  },
  {
    slug: 'elevenlabs',
    programKey: 'elevenlabs',
    name: 'ElevenLabs',
    tagline: 'Studio-grade AI voiceovers & multilingual dubbing',
    description:
      'Generate lifelike voiceovers for explainer videos, Reels, podcasts, and localized app onboarding in minutes.',
    baseUrl: 'https://elevenlabs.io/',
    category: 'business',
    badge: 'AI Creator Pick',
    appTieIn: 'Used for multilingual AI content automation',
    ctaLabel: 'Try ElevenLabs',
  },
  {
    slug: 'make',
    programKey: 'make',
    name: 'Make.com',
    tagline: 'Visual AI & business workflow automation without heavy code',
    description:
      'Connect CRMs, Google Sheets, Stripe, WhatsApp, email, and AI APIs to automate repetitive operations 24/7.',
    baseUrl: 'https://www.make.com/',
    category: 'business',
    badge: 'Automation Engine',
    appTieIn: 'Recommended in NDN AI Automation workflows',
    ctaLabel: 'Build on Make',
  },
  {
    slug: 'notion',
    programKey: 'notion',
    name: 'Notion',
    tagline: 'Connected workspace for SOPs, client portals & product roadmaps',
    description:
      'Organize company docs, project trackers, affiliate dashboards, and AI knowledge bases in one unified tool.',
    baseUrl: 'https://www.notion.so/',
    category: 'business',
    badge: 'Workspace Standard',
    appTieIn: 'Startup operations & client delivery hub',
    ctaLabel: 'Try Notion',
  },
  {
    slug: 'systeme',
    programKey: 'systeme',
    name: 'Systeme.io',
    tagline: 'All-in-one sales funnels, email marketing & course hosting',
    description:
      'Build landing pages, automated email sequences, and digital product checkouts on a generous free starter tier.',
    baseUrl: 'https://systeme.io/',
    category: 'business',
    badge: 'Funnel Builder',
    appTieIn: 'Ideal for digital product & creator monetization',
    ctaLabel: 'Launch Free Funnel',
  },

  // ── Education & Privacy (AfriPath) ─────────────────────────────────────────
  {
    slug: 'coursera',
    programKey: 'coursera',
    name: 'Coursera',
    tagline: 'University-backed certificates from Google, Meta, IBM & top schools',
    description:
      'Strengthen scholarship and international job applications with globally recognized professional certificates.',
    baseUrl: 'https://www.coursera.org/',
    category: 'education',
    badge: 'Career Boost',
    appTieIn: 'Curated for AfriPath scholarship & job seekers',
    ctaLabel: 'Browse Certificates',
  },
  {
    slug: 'nordvpn',
    programKey: 'nordvpn',
    name: 'NordVPN',
    tagline: 'Encrypted privacy protection on public Wi-Fi & remote work travel',
    description:
      'Protect banking logins, business communications, and international browsing while traveling or working remotely.',
    baseUrl: 'https://nordvpn.com/',
    category: 'education',
    badge: 'Privacy Shield',
    appTieIn: 'Recommended for remote professionals & travelers',
    ctaLabel: 'Get NordVPN',
  },
];

export const CORPORATE_MOBILE_APPS: CorporateMobileApp[] = [
  {
    id: 'the-diaspora-app',
    name: 'The Diaspora App',
    packageId: 'com.ndnanalyticsinc.thediaspora',
    category: 'Lifestyle & Business Directory',
    summary:
      'Discover diaspora-owned restaurants, businesses, services, events, and community opportunities across the UAE and global corridors.',
    websiteUrl: 'https://the-diaspora-app.web.app/',
    privacyPath: '/policies/the-diaspora-app/privacy',
    deletionPath: '/policies/the-diaspora-app/account-deletion',
  },
  {
    id: 'ndn-p2p-scanner',
    name: 'NDN P2P Scanner',
    packageId: 'com.ndnanalyticsinc.p2pscanner',
    category: 'Finance Analytics Utility',
    summary:
      'Informational P2P market-rate, order-book context, and spread calculator utility for cross-border currency and digital asset research.',
    websiteUrl: 'https://www.ndnanalytics.com/policies/ndn-p2p-scanner/privacy',
    privacyPath: '/policies/ndn-p2p-scanner/privacy',
    deletionPath: '/policies/ndn-p2p-scanner/account-deletion',
  },
  {
    id: 'afripath',
    name: 'AfriPath',
    packageId: 'com.ndnanalyticsinc.afripath',
    category: 'Education & Global Mobility',
    summary:
      'Privacy-first discovery and on-device readiness checklist platform for international scholarships, fellowships, global jobs, and visa routes.',
    websiteUrl: 'https://afripath--afripath.europe-west4.hosted.app/',
    privacyPath: '/policies/afripath/privacy',
    deletionPath: '/policies/afripath/account-deletion',
  },
  {
    id: 'njangi-house',
    name: 'Njangi House',
    packageId: 'com.ndnanalyticsinc.njangihouse',
    category: 'Community Savings Coordination',
    summary:
      'Digital Njangi (ROSCA) savings-circle coordination and transparent group workflow tracker with testnet smart-contract verification.',
    websiteUrl: 'https://njangi.xyz/',
    privacyPath: '/policies/njangi-house/privacy',
    deletionPath: '/policies/njangi-house/account-deletion',
  },
  {
    id: 'camdiag',
    name: 'CamDiag',
    packageId: 'com.ndnanalyticsinc.camdiag',
    category: 'Healthcare Reference Aid',
    summary:
      'AI-assisted clinical document review, lab-result reference, and medication safety support tool built for healthcare workers.',
    websiteUrl: 'https://camdiag-c7e78.web.app/',
    privacyPath: '/policies/camdiag/privacy',
    deletionPath: '/policies/camdiag/account-deletion',
  },
];

/**
 * Resolve any `/go/:slug` shortlink to its live affiliate/UTM destination URL.
 * Works 100% client-side on static Firebase Hosting without requiring Blaze Cloud Functions.
 */
export function resolveGoRedirect(slug: string, campaignOverride?: string): {
  name: string;
  destinationUrl: string;
  isCryptoOffer: boolean;
} | null {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;

  const partner = PARTNER_OFFERS.find(
    (o) => o.slug === normalized || o.programKey === normalized,
  );
  if (partner) {
    const campaign = campaignOverride || `deals_${partner.category}`;
    return {
      name: partner.name,
      destinationUrl: buildAffiliateUrl(partner.baseUrl, partner.programKey, campaign),
      isCryptoOffer: partner.category === 'crypto',
    };
  }

  const aiProduct = STATIC_PRODUCTS.find((p) => p.id.toLowerCase() === normalized);
  if (aiProduct) {
    const base = aiProduct.affiliateUrl || aiProduct.websiteUrl;
    const url = new URL(base);
    if (campaignOverride) {
      url.searchParams.set('utm_campaign', campaignOverride);
    }
    return {
      name: aiProduct.name,
      destinationUrl: url.toString(),
      isCryptoOffer: false,
    };
  }

  const rawCode = AFFILIATE_CODES[normalized];
  if (rawCode) {
    return {
      name: rawCode.platform,
      destinationUrl: buildAffiliateUrl(
        rawCode.registrationUrl,
        normalized,
        campaignOverride || 'partners',
      ),
      isCryptoOffer: false,
    };
  }

  return null;
}
