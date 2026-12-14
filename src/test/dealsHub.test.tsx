import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import DealsHub from '../components/deals/DealsHub';
import AffiliateRedirect from '../components/deals/AffiliateRedirect';
import {
  CORPORATE_MOBILE_APPS,
  PARTNER_OFFERS,
  resolveGoRedirect,
} from '../lib/affiliateDestinations';

describe('DealsHub and /go redirect engine', () => {
  it('renders FTC disclosure, partner offers, and all 5 corporate mobile apps', () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/deals']}>
          <DealsHub />
        </MemoryRouter>
      </HelmetProvider>,
    );

    expect(screen.getByRole('note', { name: /affiliate disclosure/i })).toBeInTheDocument();
    expect(screen.getByText('Wise')).toBeInTheDocument();
    expect(screen.getByText('OKX')).toBeInTheDocument();
    expect(screen.getByText('Shopify')).toBeInTheDocument();

    for (const app of CORPORATE_MOBILE_APPS) {
      expect(screen.getByText(app.name)).toBeInTheDocument();
    }
  });

  it('filters partner offers by category tab', () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/deals']}>
          <DealsHub />
        </MemoryRouter>
      </HelmetProvider>,
    );

    fireEvent.click(screen.getByRole('tab', { name: /diaspora & travel/i }));
    expect(screen.getByText('Wise')).toBeInTheDocument();
    expect(screen.getByText('Airalo eSIM')).toBeInTheDocument();
    expect(screen.queryByText('OKX')).not.toBeInTheDocument();
  });

  it('resolves valid /go/:slug shortcuts for partners, AI tools, and unknown slugs', () => {
    const wise = resolveGoRedirect('wise', 'diaspora_app');
    expect(wise).not.toBeNull();
    expect(wise?.destinationUrl).toContain('wise.com');
    expect(wise?.destinationUrl).toContain('utm_campaign=diaspora_app');
    expect(wise?.isCryptoOffer).toBe(false);

    const okx = resolveGoRedirect('okx');
    expect(okx?.isCryptoOffer).toBe(true);

    const gcp = resolveGoRedirect('google-cloud', 'youtube');
    expect(gcp?.destinationUrl).toContain('cloud.google.com');

    expect(resolveGoRedirect('does-not-exist-xyz')).toBeNull();
    expect(PARTNER_OFFERS.length).toBeGreaterThanOrEqual(15);
  });

  it('renders AffiliateRedirect fallback and valid redirect confirmation', () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/go/wise?campaign=tiktok']}>
          <Routes>
            <Route path="/go/:slug" element={<AffiliateRedirect />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );

    expect(screen.getByText(/Opening Wise/i)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Continue to Wise/i });
    expect(link.getAttribute('href')).toContain('utm_campaign=tiktok');
  });
});
