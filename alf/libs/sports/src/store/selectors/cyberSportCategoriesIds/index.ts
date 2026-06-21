import { pathOr } from 'ramda';
import { shallow } from 'zustand/shallow';
import { MODE, SPORT_IDS } from '../../../constants';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { CategoryId, ServiceId } from '../../types';

// TODO remove?
export const selectCyberSportCategoriesIds = () =>
  createSbSelector(
    pathOr<Partial<Record<ServiceId, CategoryId[]>>>({}, [
      'categoriesIdsBySportId',
      SPORT_IDS.CYBERSPORT
    ]),
    (cyberSportCategoriesIds) => {
      const preMatchIds = cyberSportCategoriesIds[MODE.PRE_MATCH] || [];
      const liveIds = cyberSportCategoriesIds[MODE.IN_PLAY] || [];

      return [...new Set([...preMatchIds, ...liveIds])];
    }
  );

export const useCyberSportCategoriesIds = () =>
  useSportsbookSelector(selectCyberSportCategoriesIds, [], shallow);
