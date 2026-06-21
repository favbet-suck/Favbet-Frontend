export const getCleanHash = (hash: string): string =>
  hash.startsWith('#') ? hash.slice(1) : hash;
