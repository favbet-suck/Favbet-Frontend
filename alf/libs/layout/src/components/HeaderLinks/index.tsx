import { useContext, useMemo } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useHead, usePageMetaData } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNativeAppBannerMetaTag } from '../../hooks/useNativeAppBannerMetaTag';

type OtherSettings = {
  domainsByLocale?: Record<string, string>;
  hiddenLanguageInUrl?: string;
  isNeedRemoveHiddenLangFromHrefSEO?: boolean;
};

export const HeaderLinks = (): null => {
  const { pathname, langFromPath } = useLocation();
  const { language, t } = useI18n();

  const [settings]: [SiteSettings & OtherSettings] =
    useContext(SiteSettingsContext);
  const { siteConfig, otherSettings } = settings ?? {};
  const {
    domainsByLocale = {},
    hiddenLanguageInUrl = '',
    isNeedRemoveHiddenLangFromHrefSEO = false,
    ogConfig: { showSiteName = false, ogImage = '' } = {},
    isUseCurrentLanguageForSeoOg = false,
    disableHeadLinkRuRemaping = false
  } = otherSettings ?? {};
  const {
    defaultLanguage,
    rootDomain = '',
    favicon,
    locales = [],
    siteLogo = ''
  } = siteConfig ?? {};

  const { title, description, robots, canonical } = usePageMetaData();

  const currentCanonical =
    Array.isArray(canonical) && canonical.find(({ lang }) => lang === language);
  const [location] = window.location.href.replace(/\/m\./, '/www.').split('?');
  const canonicalPageURL = currentCanonical ? currentCanonical.text : location;

  const altLinks = useMemo(() => {
    const links = [];
    for (const { lang, locales: locs } of locales) {
      for (const locale of locs) {
        const url = `${domainsByLocale[locale] || window.location.origin}${
          (isNeedRemoveHiddenLangFromHrefSEO && hiddenLanguageInUrl === lang) ||
          (pathname === '/' &&
            (defaultLanguage === lang || domainsByLocale[locale] !== undefined))
            ? ''
            : `/${!disableHeadLinkRuRemaping && (lang === 'uk' || lang === 'ru') ? 'uk' : lang}`
        }${pathname}`;

        links.push({
          lang,
          locale,
          url
        });
      }
    }

    return links;
  }, [
    defaultLanguage,
    disableHeadLinkRuRemaping,
    domainsByLocale,
    hiddenLanguageInUrl,
    isNeedRemoveHiddenLangFromHrefSEO,
    locales,
    pathname
  ]);

  const isNoIndex = !rootDomain.includes(window.location.hostname);

  const xDefaultUrl = `${window.location.origin}${
    (isNeedRemoveHiddenLangFromHrefSEO &&
      langFromPath === hiddenLanguageInUrl) ||
    !langFromPath
      ? ''
      : `/${langFromPath}`
  }${pathname}`;

  const ogUrl = `${window.location.origin}${
    isNeedRemoveHiddenLangFromHrefSEO && language === hiddenLanguageInUrl
      ? ''
      : `/${language}`
  }${pathname}`;

  const nativeAppBannerMetaTag = useNativeAppBannerMetaTag();

  useHead({
    title,

    link: [
      { rel: 'canonical', href: canonicalPageURL },
      ...altLinks.map((altLink) => ({
        key: `${altLink.lang}_${altLink.locale}`,
        rel: 'alternate',
        hreflang: altLink.locale,
        href: altLink.url
      })),
      {
        key: 'x-default',
        rel: 'alternate',
        hreflang: 'x-default',
        href: xDefaultUrl
      },
      { key: 'shortcut icon', rel: 'shortcut icon', href: favicon }
    ],

    meta: [
      isNoIndex && { name: 'robots', content: 'noindex, nofollow' },
      !isNoIndex && robots && { name: 'robots', content: robots },
      description && { name: 'description', content: description },

      nativeAppBannerMetaTag,

      showSiteName && {
        property: 'og:site_name',
        content: t('seo.og-site-name')
      },
      title && { property: 'og:title', content: title },
      description && { property: 'og:description', content: description },
      {
        property: 'og:url',
        content: isUseCurrentLanguageForSeoOg ? ogUrl : xDefaultUrl
      },
      (ogImage || siteLogo) && {
        property: 'og:image',
        content: ogImage || siteLogo
      }
    ]
  });

  return null;
};
