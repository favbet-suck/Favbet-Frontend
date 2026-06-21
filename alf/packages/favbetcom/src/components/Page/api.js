const PROD_PAGES = {
  '/sports': () => import('./configModules/sports'),
  '/results': () => import('./pages/results'),
  '/live': () => import('./configModules/live'),
  '/e-sports': () => import('./configModules/e-sports'),
  '/personal-office': () => import('./configModules/personal-office'),
  '/login': () => import('./pages/login'),
  '/forgot-password': () => import('./pages/forgot-password'),
  '/casino': () => import('./configModules/casino'),
  '/games': () => import('./configModules/games'),
  '/promos': () => import('./configModules/promos'),
  '/new-promos': () => import('./pages/promotions'),
  '/live-casino': () => import('./configModules/live-casino'),
  '/instant-games': () => import('./configModules/instant-games'),
  '/aviator': () => import('./pages/aviator'),
  '/keno': () => import('./pages/keno'),
  '/lottery': () => import('./pages/lottery'),
  '/bet-games': () => import('./pages/betgames'),
  '/sport-poker': () => import('./pages/sport-poker'),
  '/tv-bet': () => import('./pages/tv-bet'),
  '/virtual-sports': () => import('./configModules/virtual-sports'),
  '/bets': () => import('./pages/bets-redirect'),
  '/register': () => import('./configModules/register'),
  '/refer.php': () => import('./pages/refer-php'),
  '/shop': () => import('./configModules/shop'),
  '/assistant': () => import('./pages/assistant'),
  '/unsubscribe': () => import('./pages/unsubscribe'),
  '/successful-deposit': () => import('./pages/successful-deposit'),
  '/unsuccessful-deposit': () => import('./pages/unsuccessful-deposit'),
  '/error-email-verification': () => import('./pages/error-email-verification'),
  '/successful-email-verification': () =>
    import('./pages/successful-email-verification'),
  '/responsible-gaming': () => import('./pages/responsible-gaming'),
  '/calculator': () => import('./pages/system-bet-calculator'),
  '/cookie-declaration': () => import('./pages/cookie-declaration'),
  '/settings': () => import('./pages/settings'),
  '/sharelive': () => import('./pages/sharelive'),
  '/help': () => import('./configModules/help')
};

const DEV_PAGES = {
  '/euro2020': () => import('./configModules/euro2020'),
  '/test-snippet': () => import('./pages/test-snippet'),
  '/nav-lobby': () => import('./configModules/nav-lobby')
};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
