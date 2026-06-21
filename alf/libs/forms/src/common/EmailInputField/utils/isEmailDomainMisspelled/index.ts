import damerauLevenshtein from 'damerau-levenshtein';

const MAX_DISTANCE = 1;

export const isEmailDomainMisspelled = (
  email: string,
  domains: string[]
): boolean => {
  if (!email.includes('@')) {
    return false;
  }

  const domain = email.split('@')[1].toLowerCase();
  let hasCloseMatch = false;

  for (const validDomain of domains) {
    const { steps: distance } = damerauLevenshtein(domain, validDomain);

    if (distance === 0) {
      return false;
    }

    if (distance <= MAX_DISTANCE) {
      hasCloseMatch = true;
    }
  }

  return hasCloseMatch;
};
