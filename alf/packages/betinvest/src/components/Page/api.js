const PROD_PAGES = {
  '/sports': () => import('./configModules/sports'),
  '/results': () => import('./pages/results'),
  '/live': () => import('./configModules/live'),
  '/e-sports': () => import('./configModules/e-sports'),
  '/personal-office': () => import('./configModules/personal-office'),
  '/login': () => import('./pages/login'),
  '/register': () => import('./configModules/register'),
  '/forgot-password': () => import('./pages/forgot-password'),
  '/casino': () => import('./configModules/casino'),
  '/bets': () => import('./pages/bets-redirect')
};

const DEV_PAGES = {
  '/short-register': () => import('./pages/short-reg'),
  '/short-register-success': () => import('./pages/short-reg-success')
};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
