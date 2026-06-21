import { TWO_GAMES_PER_ROW_BREAKPOINT } from '../constants';

export const getGamesPerRowByScreenSize = (
  screenSize: number
): number | null => {
  // values from breakpoints in css
  if (screenSize > 1881) {
    return 11;
  }
  if (screenSize <= 1880 && screenSize > 1700) {
    return 10;
  }
  if (screenSize <= 1700 && screenSize > 1508) {
    return 9;
  }
  if (screenSize <= 1508 && screenSize > 1330) {
    return 8;
  }
  if (screenSize <= 1330 && screenSize > 1110) {
    return 7;
  }
  if (screenSize <= 1110 && screenSize > 882) {
    return 6;
  }
  if (screenSize <= 882 && screenSize > 712) {
    return 5;
  }
  if (screenSize <= 712 && screenSize > 542) {
    return 4;
  }
  if (screenSize <= 542 && screenSize > 320) {
    return 3;
  }

  if (screenSize <= TWO_GAMES_PER_ROW_BREAKPOINT) {
    return 2;
  }

  return null;
};
