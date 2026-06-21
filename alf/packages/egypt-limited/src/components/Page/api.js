const PROD_PAGES = {
  '/personal-office': () => import('./configModules/personal-office'),
  '/login': () => import('./pages/login'),
  '/login-modal': () => import('./pages/loginModal'),
  '/forgot-password': () => import('./pages/forgot-password'),
  '/forgot-password-modal': () => import('./pages/forgot-password-modal'),
  '/casino': () => import('./configModules/casino'),
  '/promos': () => import('./configModules/promos'),
  '/register-email-update': () => import('./pages/register-email-update'),
  '/refer.php': () => import('./pages/refer-php'),
  '/short-register': () => import('./pages/register.json'),
  '/short-register-modal': () => import('./pages/register-modal.json'),
  '/settings': () => import('./pages/settings'),
  '/error-email-verification': () => import('./pages/error-email-verification'),
  '/successful-email-verification': () =>
    import('./pages/successful-email-verification'),
  '/confirm_email': () => import('./pages/confirm-email'),
  '/quizz-details': () => import('./pages/quizz-details'),
  '/casino-test-for-auditors': () => import('./pages/casino-test-for-auditors'),
  '/help': () => import('./configModules/help')
};

const DEV_PAGES = {};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
