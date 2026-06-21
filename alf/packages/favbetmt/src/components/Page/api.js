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
  '/promos': () => import('./configModules/promos'),
  '/live-casino': () => import('./configModules/live-casino'),
  '/aviator': () => import('./configModules/aviator'),
  '/keno': () => import('./pages/keno'),
  '/lottery': () => import('./pages/lottery'),
  '/bet-games': () => import('./pages/betgames'),
  '/sport-poker': () => import('./pages/sport-poker'),
  '/tv-bet': () => import('./pages/tv-bet'),
  '/virtual-sports': () => import('./configModules/virtual-sports'),
  '/bets': () => import('./pages/bets-redirect'),
  '/refer.php': () => import('./pages/refer-php'),
  '/terms-and-conditions': () => import('./pages/terms-and-conditions'),
  '/cookie-declaration': () => import('./pages/cookie-declaration'),
  '/calculator': () => import('./pages/system-bet-calculator'),
  '/nav-lobby': () => import('./pages/nav-lobby'),
  '/reality-check': () => import('./pages/reality-check'),
  '/confirm_email': () => import('./pages/confirm-email')
};

const DEV_PAGES = {};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
