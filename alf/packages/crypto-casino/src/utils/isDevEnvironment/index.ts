export const isDevEnvironment = () =>
  window.location.hostname === 'localhost' ||
  window.location.hostname === 'cc2.betinvest.me' ||
  window.location.hostname.startsWith('prev');
