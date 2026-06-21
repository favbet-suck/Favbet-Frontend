export const normalizePath = (pathname = '') =>
  pathname.split('/').filter(Boolean).join('/');
