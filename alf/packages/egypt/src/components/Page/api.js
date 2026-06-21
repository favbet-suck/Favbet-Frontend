const PROD_PAGES = {
  '/social-tests': import('./pages/social-tests.json'),
  '/sports': () => import('./configModules/sports'),
  '/e-sports': () => import('./configModules/e-sports'),
  '/results': () => import('./pages/results'),
  '/live': () => import('./configModules/live'),
  '/personal-office': () => import('./configModules/personal-office'),
  '/login': () => import('./pages/login'),
  '/login-modal': () => import('./pages/loginModal'),
  '/forgot-password': () => import('./pages/forgot-password'),
  '/forgot-password-modal': () => import('./pages/forgot-password-modal'),
  '/casino': () => import('./configModules/casino'),
  '/promos': () => import('./configModules/promos'),
  '/register-email-update': () => import('./pages/register-email-update'),
  '/aviator': () => import('./pages/aviator'),
  '/refer.php': () => import('./pages/refer-php'),
  '/unsubscribe': () => import('./pages/unsubscribe'),
  '/short-register': () => import('./pages/register.json'),
  '/short-register-modal': () => import('./pages/register-modal.json'),
  '/settings': () => import('./pages/settings'),
  '/error-email-verification': () => import('./pages/error-email-verification'),
  '/successful-email-verification': () =>
    import('./pages/successful-email-verification'),
  '/responsible-gambling': () => import('./pages/responsible-gaming'),
  '/calculator': () => import('./pages/system-bet-calculator'),
  '/confirm_email': () => import('./pages/confirm-email'),
  '/casino-test-for-auditors': () => import('./pages/casino-test-for-auditors'),
  '/help': () => import('./configModules/help')
};

const DEV_PAGES = {};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
