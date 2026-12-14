import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import SEO from '../seo/SEO';
import { resolveGoRedirect } from '../../lib/affiliateDestinations';
import { trackEvent } from '../../lib/analytics';

export default function AffiliateRedirect() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const campaign = searchParams.get('campaign') || searchParams.get('utm_campaign') || undefined;
  const resolved = resolveGoRedirect(slug, campaign);

  useEffect(() => {
    if (!resolved) return;

    trackEvent('affiliate_redirect', {
      slug,
      partner: resolved.name,
      campaign: campaign || 'default',
    });

    const timer = window.setTimeout(() => {
      window.location.replace(resolved.destinationUrl);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [resolved, slug, campaign]);

  if (!resolved) {
    return (
      <>
        <SEO
          title="Partner Link Not Found — NDN Analytics Inc."
          description="Explore curated affiliate tools and resources from NDN Analytics Inc."
          canonicalPath="/deals"
        />
        <section style={{ minHeight: '70vh', padding: '140px 20px 80px', textAlign: 'center' }}>
          <h1 style={{ fontFamily: "'Syne Variable', 'Syne', sans-serif", color: 'var(--text-primary)' }}>
            Partner link not found
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
            We could not match that partner shortcut. Browse all active partner offers below.
          </p>
          <Link
            to="/deals"
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              borderRadius: 8,
              background: 'rgba(6, 182, 212, 0.18)',
              border: '1px solid var(--brand-cyan)',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            View All Partner Deals
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO
        title={`Redirecting to ${resolved.name} — NDN Analytics Inc.`}
        description={`Opening ${resolved.name} via NDN Analytics Inc. partner link.`}
        canonicalPath="/deals"
      />
      <section style={{ minHeight: '70vh', padding: '140px 20px 80px', textAlign: 'center' }}>
        <div
          style={{
            maxWidth: 520,
            margin: '0 auto',
            padding: 32,
            borderRadius: 16,
            background: 'rgba(7, 24, 41, 0.65)',
            border: '1px solid rgba(6, 182, 212, 0.25)',
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
              fontSize: '0.72rem',
              letterSpacing: '0.16em',
              color: 'var(--brand-cyan)',
              textTransform: 'uppercase',
              marginBottom: 12,
            }}
          >
            NDN Analytics Partner Redirect
          </div>
          <h1
            style={{
              fontFamily: "'Syne Variable', 'Syne', sans-serif",
              fontSize: '1.6rem',
              color: 'var(--text-primary)',
              marginBottom: 12,
            }}
          >
            Opening {resolved.name}&hellip;
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 22 }}>
            You are leaving ndnanalytics.com for an external partner website. Some partner links may
            earn NDN Analytics Inc. a referral commission at no extra cost to you.
            {resolved.isCryptoOffer
              ? ' Digital asset services carry risk and are subject to local regulations.'
              : ''}
          </p>
          <a
            href={resolved.destinationUrl}
            rel="noopener noreferrer sponsored"
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              borderRadius: 8,
              background: 'rgba(6, 182, 212, 0.2)',
              border: '1px solid var(--brand-cyan)',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Continue to {resolved.name} &rarr;
          </a>
        </div>
      </section>
    </>
  );
}
