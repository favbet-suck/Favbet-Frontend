import { render, waitFor } from '@testing-library/react';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { SiteSettingsContext } from '@namespace/cms';
import { HeaderLinks } from './index';

jest.unmock('@namespace/common/src/hooks/useHead');

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ language: 'en', t: (k: string) => k }),
  useLocation: () => ({ pathname: '/sports', langFromPath: 'en' })
}));

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  usePageMetaData: () => ({
    title: 'title.meta',
    description: 'description.meta',
    robots: 'index, follow',
    canonical: undefined
  })
}));

jest.mock('../../hooks/useNativeAppBannerMetaTag', () => ({
  useNativeAppBannerMetaTag: () => null
}));

const setWindowLocation = (pathWithQuery: string) => {
  window.history.pushState({}, '', pathWithQuery);
};

const attr = (el: Element | null, name: string): string | null =>
  el ? el.getAttribute(name) : null;

const baseSettings = {
  siteConfig: {
    defaultLanguage: 'en',
    rootDomain: 'localhost',
    favicon: '/favicon.ico',
    siteLogo: '/logo.png',
    locales: [
      { lang: 'en', locales: ['en', 'en-US'] },
      { lang: 'uk', locales: ['uk'] }
    ]
  },
  otherSettings: {
    domainsByLocale: {},
    hiddenLanguageInUrl: '',
    isNeedRemoveHiddenLangFromHrefSEO: false
  }
};

const renderWithHead = (settings = baseSettings) => {
  const head = createHead();

  render(
    <UnheadProvider head={head}>
      <SiteSettingsContext.Provider value={[settings]}>
        <HeaderLinks />
      </SiteSettingsContext.Provider>
    </UnheadProvider>
  );
};

describe('HeaderLinks', () => {
  it('renders canonical, alternate links, x-default, robots and favicon', async () => {
    setWindowLocation('/sports?x=1');

    renderWithHead();

    const q = (sel: string) => document.head.querySelector(sel);
    const qAll = (sel: string) => [...document.querySelectorAll(sel)];
    const { origin } = window.location;

    await waitFor(() => {
      expect(q('link[rel="canonical"]')?.getAttribute('href')).toBe(
        `${origin}/sports`
      );

      expect(
        q('link[rel="alternate"][hrefLang="x-default"]')?.getAttribute('href')
      ).toBe(`${origin}/en/sports`);

      expect(
        qAll('meta[name="robots"]').map((m) => m.getAttribute('content'))
      ).toEqual(expect.arrayContaining(['index, follow']));

      expect(q('link[rel="shortcut icon"]')?.getAttribute('href')).toBe(
        '/favicon.ico'
      );

      const alt = qAll('link[rel="alternate"]:not([hrefLang="x-default"])').map(
        (l) => ({
          lang: l.getAttribute('hrefLang'),
          href: l.getAttribute('href')
        })
      );

      expect(alt).toEqual(
        expect.arrayContaining([
          { lang: 'en', href: `${origin}/en/sports` },
          { lang: 'en-US', href: `${origin}/en/sports` },
          { lang: 'uk', href: `${origin}/uk/sports` }
        ])
      );
    });
  });

  it('respects hiddenLanguageInUrl removal when isNeedRemoveHiddenLangFromHrefSEO is true', async () => {
    setWindowLocation('/sports');

    const settings = {
      ...baseSettings,
      otherSettings: {
        ...baseSettings.otherSettings,
        hiddenLanguageInUrl: 'en',
        isNeedRemoveHiddenLangFromHrefSEO: true
      }
    };

    renderWithHead(settings);

    const query = (sel: string) => document.querySelector(sel);
    const { origin } = window.location;

    await waitFor(() => {
      expect(attr(query('link[rel="alternate"][hrefLang="en"]'), 'href')).toBe(
        `${origin}/sports`
      );
      expect(
        attr(query('link[rel="alternate"][hrefLang="x-default"]'), 'href')
      ).toBe(`${origin}/sports`);
    });
  });
});
