import { CASINO_TYPE_MAP } from '../../../../constants';

export const getCanonicalCasinoUrl = () => {
  const { origin, pathname } = window.location;

  const transformedPath = pathname.replace(
    CASINO_TYPE_MAP.instantGames,
    CASINO_TYPE_MAP.casino
  );

  return `${origin}${transformedPath}`;
};
