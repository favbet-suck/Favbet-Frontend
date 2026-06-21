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
  '/short-register': () => import('./configModules/short-register'),
  '/error-email-verification': () => import('./pages/error-email-verification'),
  '/successful-email-verification': () =>
    import('./pages/successful-email-verification'),
  '/settings': () => import('./pages/settings'),
  '/calculator': () => import('./pages/system-bet-calculator'),
  '/hall-of-fame': () => import('./pages/hall-of-fame'),
  '/help': () => import('./configModules/help'),
  // '/bonus-selection': () => import('./pages/bonus-selection')
  '/confirm_email': () => import('./pages/confirm-email')
};

const DEV_PAGES = {};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
