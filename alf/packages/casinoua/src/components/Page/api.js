const PROD_PAGES = {
  '/personal-office': () => import('./configModules/personal-office'),
  '/native': () => import('./configModules/native'),
  '/login': () => import('./pages/login'),
  '/forgot-password': () => import('./pages/forgot-password'),
  '/casino': () => import('./configModules/casino'),
  '/live-casino': () => import('./configModules/live-casino'),
  '/instant-games': () => import('./configModules/instant-games'),
  '/casino-test-for-auditors': () =>
    import('./configModules/casino-test-for-auditors'),
  '/promos': () => import('./configModules/promos'),
  '/register-email-update': () => import('./pages/register-email-update'),
  '/aviator': () => import('./pages/aviator'),
  '/refer.php': () => import('./pages/refer-php'),
  '/unsubscribe': () => import('./pages/unsubscribe'),
  '/successful-deposit': () => import('./pages/successful-deposit'),
  '/unsuccessful-deposit': () => import('./pages/unsuccessful-deposit'),
  '/short-register': () => import('./configModules/short-register'),
  '/error-email-verification': () => import('./pages/error-email-verification'),
  '/successful-email-verification': () =>
    import('./pages/successful-email-verification'),
  '/responsible-gambling': () => import('./pages/responsible-gaming'),
  '/calculator': () => import('./pages/system-bet-calculator'),
  '/mandatory-limit': () => import('./pages/mandatory-limit'),
  '/mandatory-limit-game-restrictions': () =>
    import('./pages/mandatory-limit-game-restriction'),
  '/restricted-access': () => import('./pages/mandatory-limit'),
  '/hall-of-fame': () => import('./pages/hall-of-fame'),
  '/help': () => import('./configModules/help'),
  '/bonus-selection': () => import('./pages/bonus-selection')
};

const DEV_PAGES = {};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
