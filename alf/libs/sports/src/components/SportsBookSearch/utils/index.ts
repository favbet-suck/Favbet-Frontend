export const sanitizeSearchValue = (value: string) =>
  value.replace(/^[^\p{L}\p{N}]+/u, '');
