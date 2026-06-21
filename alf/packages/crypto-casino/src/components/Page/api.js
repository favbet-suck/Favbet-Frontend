import { SPORT_PREFIX } from '../../constants';

const PROD_PAGES = {
  '/social-tests': () => import('./pages/social-tests.json'),
  [`/sports${SPORT_PREFIX}`]: () => import('./configModules/sports'),
  [`/results${SPORT_PREFIX}`]: () => import('./pages/results'),
  [`/live${SPORT_PREFIX}`]: () => import('./configModules/live'),
  '/personal-office': () => import('./configModules/personal-office'),
  '/casino': () => import('./configModules/casino'),
  '/live-casino': () => import('./configModules/live-casino'),
  '/instant-games': () => import('./configModules/instant-games'),
  '/promos': () => import('./configModules/promos'),
  '/register-email-update': () => import('./pages/register-email-update'),
  '/aviator': () => import('./pages/aviator'),
  '/refer.php': () => import('./pages/refer-php'),
  '/unsubscribe': () => import('./pages/unsubscribe'),
  '/successful-deposit': () => import('./pages/unsuccessful-deposit'),
  '/unsuccessful-deposit': () => import('./pages/unsuccessful-deposit'),
  '/settings': () => import('./pages/settings'),
  '/error-email-verification': () => import('./pages/error-email-verification'),
  '/successful-email-verification': () =>
    import('./pages/successful-email-verification'),
  '/responsible-gambling': () => import('./pages/responsible-gaming'),
  [`/calculator${SPORT_PREFIX}`]: () => import('./pages/system-bet-calculator'),
  '/confirm_email': () => import('./pages/confirm-email'),
  '/casino-test-for-auditors': () =>
    import('./configModules/casino-test-for-auditors'),
  '/e-sports': () => import('./configModules/e-sports'),
  '/privacy-policy': () => import('./pages/privacy-policy'),
  '/blog': () => import('./configModules/blog'),
  '/blog2': () => import('./configModules/blog2'),
  '/deposit-modal': () => import('./pages/depositModal')
};

const DEV_PAGES = {};

export const FALLBACK_PAGES =
  process.env.NODE_ENV === 'development'
    ? { ...PROD_PAGES, ...DEV_PAGES }
    : PROD_PAGES;
