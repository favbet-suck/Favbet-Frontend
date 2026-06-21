import { pathOr, propEq } from 'ramda';
import { MODE, SPORT_IDS } from '../../../constants';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { Sport } from '../../types';

export const selectCyberSportSport = () =>
  createSbSelector(
    [
      pathOr<Sport[]>([], ['sports', MODE.PRE_MATCH]),
      pathOr<Sport[]>([], ['sports', MODE.IN_PLAY])
    ],
    (preMatch, live) =>
      preMatch.find(propEq(SPORT_IDS.CYBERSPORT, 'sportId')) ??
      live.find(propEq(SPORT_IDS.CYBERSPORT, 'sportId'))
  );

export const useCyberSportSport = () =>
  useSportsbookSelector(selectCyberSportSport, []);
