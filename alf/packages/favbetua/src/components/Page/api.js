const PROD_PAGES = {
  '/sports': () => import('./configModules/sports.js'),
  '/results': () => import('./pages/results'),
  '/live': () => import('./configModules/live'),
  '/e-sports': () => import('./configModules/e-sports'),
  '/personal-office': () => import('./configModules/personal-office'),
  '/login': () => import('./pages/login'),
  '/forgot-password': () => import('./pages/forgot-password'),
  '/casino': () => import('./configModules/casino'),
  '/live-casino': () => import('./configModules/live-casino'),
  '/instant-games': () => import('./configModules/instant-games'),
  '/promos': () => import('./configModules/promos'),
  '/email_verification': () => import('./configModules/email-verification'),
  '/register-email-update': () => import('./pages/register-email-update'),
  '/aviator': () => import('./pages/aviator'),
  '/refer.php': () => import('./pages/refer-php'),
  '/unsubscribe': () => import('./pages/unsubscribe'),
  '/successful-deposit': () => import('./configModules/successful-deposit'),
  '/unsuccessful-deposit': () => import('./pages/unsuccessful-deposit'),
  '/pending-deposit': () => import('./pages/pending-deposit.json'),
  '/short-register': () => import('./pages/register'),
  '/error-email-verification': () => import('./pages/error-email-verification'),
  '/successful-email-verification': () =>
    import('./pages/successful-email-verification'),
  '/responsible-gaming': () => import('./pages/responsible-gaming'),
  '/calculator': () => import('./pages/system-bet-calculator'),
  '/settings': () => import('./pages/settings'),
  '/mandatory-limit': () => import('./pages/mandatory-limit'),
  '/mandatory-limit-game-restrictions': () =>
    import('./pages/mandatory-limit-game-restriction'),
  '/sharelive': () => import('./pages/sharelive'),
  '/change-blocked-email': () => import('./configModules/change-blocked-email'),
  '/confirm_email_change': () => import('./pages/confirm-email-change'),
  '/help': () => import('./configModules/help'),
  '/restricted-access': () => import('./pages/restricted-access')
};

const DEV_PAGES = {};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
