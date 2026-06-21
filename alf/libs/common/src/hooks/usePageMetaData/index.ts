import { useContext } from 'react';
import { PageContext } from '@namespace/cms';
import { replacePlaceholders, useI18n, useLocation } from '@namespace/i18n';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'pages'
);

type Replacers = (string | number | undefined)[];

type PageContextValue = {
  page?: {
    pageConfig?: Record<string, unknown>;
    seoTemplates?: Array<{ pageUrl?: unknown; [key: string]: unknown }>;
  };
  seoConfig?: Record<string, unknown>;
};

type PageMetaData = {
  title: string;
  description: string;
  robots: unknown;
  canonical: unknown;
};

const toStringValue = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

export const usePageMetaData = (replacers: Replacers = []): PageMetaData => {
  const { page, seoConfig = {} } = useContext<PageContextValue>(PageContext);
  const { pathname } = useLocation();
  const { t } = useI18n();
  const { pageConfig = {}, seoTemplates = [] } = page || {};
  const pageSeoTemplate =
    seoTemplates?.find(
      (template) =>
        typeof template.pageUrl === 'string' &&
        `${template.pageUrl}/` === pathname
    ) ||
    seoTemplates?.find(
      (template) =>
        typeof template.pageUrl === 'string' && template.pageUrl.includes('/:')
    ); // take template by pattern if don't have by pathname

  const {
    metaDescription: seoDescription,
    pageTitle: seoPageTitle,
    robots: seoRobots,
    canonicalTag: seoCanonical
  } = pageSeoTemplate || seoConfig;

  const {
    canonicalTag: pageConfigCanonical = null,
    robots: pageConfigRobots = null,
    metaDescription: pageConfigDescription,
    pageTitleTranslation: pageConfigTitleTranslation,
    pageTitle: pageConfigTitle
  } = pageConfig;

  const seoTitle = seoPageTitle || pageConfigTitleTranslation;
  const plexSeoTitle =
    isUsePlex && typeof seoPageTitle === 'string'
      ? replacePlaceholders(seoPageTitle, replacers)
      : undefined;

  const defaultTitle = t('page.defaultTitle');
  const defaultDescription = t('page.defaultDescription');

  const seoTitleKey = toStringValue(seoTitle);
  const pageTitleValue = toStringValue(pageConfigTitle);
  const title =
    plexSeoTitle ||
    (seoTitleKey ? t(seoTitleKey, replacers, defaultTitle) : undefined) ||
    pageTitleValue ||
    pathname;

  const descriptionKey =
    toStringValue(seoDescription) || toStringValue(pageConfigDescription);
  const description = descriptionKey
    ? t(descriptionKey, replacers, defaultDescription)
    : defaultDescription;
  const robots = seoRobots || pageConfigRobots;
  const canonical = seoCanonical || pageConfigCanonical;
  return { title, description, robots, canonical };
};
