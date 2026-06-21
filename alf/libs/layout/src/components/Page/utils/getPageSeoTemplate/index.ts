import { matchPath } from 'react-router';

export type SeoTemplate = {
  pageUrl: string;
  canonicalTag?: string[];
  metaDescription?: string;
  pageTitle?: string;
  robots?: string;
  snippetId?: string;
};

const getPageSeoTemplate = (
  seoTemplates: SeoTemplate[] | undefined,
  pathname: string
): SeoTemplate | undefined => {
  if (!seoTemplates?.length) {
    return undefined;
  }

  const specificSeoTemplate = seoTemplates.find(
    ({ pageUrl }) => `${pageUrl}/` === pathname
  );

  if (specificSeoTemplate) {
    return specificSeoTemplate;
  }

  return seoTemplates.find(({ pageUrl }) =>
    Boolean(matchPath({ path: pageUrl }, pathname))
  );
};

export default getPageSeoTemplate;
