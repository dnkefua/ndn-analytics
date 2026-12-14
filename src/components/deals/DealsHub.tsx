import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../seo/SEO';
import {
  PARTNER_OFFERS,
  CORPORATE_MOBILE_APPS,
  type DealCategory,
} from '../../lib/affiliateDestinations';
import { buildAffiliateUrl } from '../../lib/affiliateCodes';

const CATEGORY_TABS: Array<{ id: 'all' | DealCategory; label: string }> = [
  { id: 'all', label: 'All Partners' },
  { id: 'diaspora', label: 'Diaspora & Travel' },
  { id: 'business', label: 'AI & Business Stack' },
  { id: 'crypto', label: 'Crypto & Security' },
  { id: 'education', label: 'Education & Privacy' },
];

export default function DealsHub() {
  const [activeCategory, setActiveCategory] = useState<'all' | DealCategory>('all');

  const filteredOffers =
    activeCategory === 'all'
      ? PARTNER_OFFERS
      : PARTNER_OFFERS.filter((offer) => offer.category === activeCategory);

  return (
    <>
      <SEO
        title="Partner Deals, Apps & Recommended Tools — NDN Analytics Inc."
        description="Curated financial, travel eSIM, AI software, cloud hosting, and education tools recommended by NDN Analytics Inc., alongside our published Android apps and compliance center."
        keywords="NDN Analytics apps, diaspora remittance tools, AI software stack, travel eSIM, affiliate partners, NDN Analytics Inc"
        canonicalPath="/deals"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Apps & Partner Deals', path: '/deals' },
        ]}
      />

      <section style={{ minHeight: '100vh', padding: '120px 0 96px' }}>
        <div className="container" style={{ maxWidth: 1120, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: 40 }}>
            <div
              style={{
                fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                color: 'var(--brand-cyan)',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              NDN Analytics Inc. · Ecosystem &amp; Partner Hub
            </div>
            <h1
              style={{
                fontFamily: "'Syne Variable', 'Syne', sans-serif",
                fontSize: 'clamp(2rem, 4.5vw, 3.1rem)',
                fontWeight: 900,
                color: 'var(--text-primary)',
                lineHeight: 1.12,
                marginBottom: 14,
              }}
            >
              Recommended Tools &amp; Published Mobile Apps
            </h1>
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                maxWidth: '68ch',
                lineHeight: 1.75,
                marginBottom: 20,
              }}
            >
              Curated remittance, travel eSIM, AI automation, cloud hosting, and security tools matched
              to the communities we serve across our mobile apps and enterprise consulting practice.
            </p>

            {/* FTC Affiliate Disclosure */}
            <div
              role="note"
              aria-label="Affiliate Disclosure"
              style={{
                background: 'rgba(6, 182, 212, 0.06)',
                border: '1px solid rgba(6, 182, 212, 0.22)',
                borderRadius: 12,
                padding: '14px 18px',
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
              }}
            >
              <strong style={{ color: 'var(--text-primary)' }}>Partner Disclosure:</strong> Some outbound
              links below are affiliate or referral links. If you sign up or purchase through them, NDN
              Analytics Inc. may earn a commission at no extra cost to you. Crypto and financial tools are
              listed for informational comparison only and do not constitute financial advice.
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter partner tools by category"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 28,
            }}
          >
            {CATEGORY_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.id)}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 999,
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    border: selected
                      ? '1px solid var(--brand-cyan)'
                      : '1px solid rgba(148, 163, 184, 0.25)',
                    background: selected
                      ? 'rgba(6, 182, 212, 0.18)'
                      : 'rgba(7, 24, 41, 0.55)',
                    color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Partner Offer Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 20,
              marginBottom: 72,
            }}
          >
            {filteredOffers.map((offer) => {
              const directUrl = buildAffiliateUrl(
                offer.baseUrl,
                offer.programKey,
                `deals_${offer.category}`,
              );
              return (
                <article
                  key={offer.slug}
                  style={{
                    background: 'rgba(7, 24, 41, 0.6)',
                    border: '1px solid rgba(6, 182, 212, 0.16)',
                    borderRadius: 16,
                    padding: 24,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                        marginBottom: 10,
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: "'Syne Variable', 'Syne', sans-serif",
                          fontSize: '1.18rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          margin: 0,
                        }}
                      >
                        {offer.name}
                      </h2>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
                          fontSize: '0.68rem',
                          color: 'var(--brand-cyan)',
                          background: 'rgba(6, 182, 212, 0.12)',
                          border: '1px solid rgba(6, 182, 212, 0.25)',
                          borderRadius: 999,
                          padding: '3px 9px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {offer.badge}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-primary)',
                        margin: '0 0 8px',
                        fontWeight: 500,
                      }}
                    >
                      {offer.tagline}
                    </p>
                    <p
                      style={{
                        fontSize: '0.84rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.65,
                        margin: '0 0 12px',
                      }}
                    >
                      {offer.description}
                    </p>
                    <div
                      style={{
                        fontSize: '0.76rem',
                        color: 'var(--text-tertiary)',
                        fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
                      }}
                    >
                      {offer.appTieIn}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      style={{
                        display: 'inline-block',
                        padding: '9px 15px',
                        borderRadius: 8,
                        background: 'rgba(6, 182, 212, 0.16)',
                        border: '1px solid rgba(6, 182, 212, 0.45)',
                        color: 'var(--text-primary)',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                      }}
                    >
                      {offer.ctaLabel} &rarr;
                    </a>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
                        fontSize: '0.7rem',
                        color: 'var(--text-tertiary)',
                      }}
                    >
                      /go/{offer.slug}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Published Mobile Apps Portfolio (Corporate Verification & Compliance Hub) */}
          <div id="mobile-apps" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 56 }}>
            <div
              style={{
                fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                color: 'var(--brand-cyan)',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}
            >
              Google Play Publisher · NDN ANALYTICS INC. (D-U-N-S 145008948)
            </div>
            <h2
              style={{
                fontFamily: "'Syne Variable', 'Syne', sans-serif",
                fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                marginBottom: 12,
              }}
            >
              Mobile Applications by NDN Analytics Inc.
            </h2>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--text-secondary)',
                maxWidth: '68ch',
                marginBottom: 28,
                lineHeight: 1.7,
              }}
            >
              Official consumer and enterprise mobile software developed and maintained by NDN Analytics
              Inc. (5406 E 23RD St, Tulsa, OK 74114-3708, USA). View our centralized{' '}
              <a href="/policies" style={{ color: 'var(--brand-cyan)' }}>
                App Privacy &amp; Account Deletion Center
              </a>{' '}
              or explore our{' '}
              <Link to="/ai-tools" style={{ color: 'var(--brand-cyan)' }}>
                AI Tools Directory
              </Link>
              .
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: 18,
              }}
            >
              {CORPORATE_MOBILE_APPS.map((app) => (
                <article
                  key={app.id}
                  style={{
                    background: 'rgba(7, 24, 41, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: 14,
                    padding: 20,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
                      fontSize: '0.68rem',
                      color: 'var(--brand-cyan)',
                      marginBottom: 6,
                    }}
                  >
                    {app.category}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Syne Variable', 'Syne', sans-serif",
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      margin: '0 0 8px',
                    }}
                  >
                    {app.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.65,
                      margin: '0 0 14px',
                    }}
                  >
                    {app.summary}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: '0.8rem' }}>
                    <a
                      href={app.privacyPath}
                      style={{ color: 'var(--brand-cyan)', textDecoration: 'none' }}
                    >
                      Privacy Policy
                    </a>
                    <a
                      href={app.deletionPath}
                      style={{ color: 'var(--brand-cyan)', textDecoration: 'none' }}
                    >
                      Account Deletion
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
