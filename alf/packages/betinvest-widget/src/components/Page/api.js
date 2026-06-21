const PROD_PAGES = {
  '/sports': () => import('./configModules/sports'),
  '/results': () => import('./pages/results'),
  '/live': () => import('./configModules/live'),
  '/e-sports': () => import('./configModules/e-sports')
};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development' ? { ...PROD_PAGES } : PROD_PAGES;
