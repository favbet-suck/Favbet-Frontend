import { Replacers } from '../../types/replacers';

export const replacePlaceholders = (string = '', replacers: Replacers = []) =>
  string.replace(/{(\d+)}/g, (_, i) => {
    const replacement = replacers[+i];
    return replacement !== undefined && replacement !== null
      ? String(replacement)
      : '';
  });
