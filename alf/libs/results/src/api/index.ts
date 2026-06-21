import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, pathToUrl, post } from '@namespace/helpers';
import {
  CategoriesNames,
  Pages,
  SportEventItemProcess,
  SportResults,
  SportsNamesResult,
  TournamentsNames
} from '../store/types';

const { LINEOUT } = ENDPOINTS.SPORTS;

export const getSportsEventResults = ({
  date,
  id,
  page = 1,
  categoryId,
  tournamentId,
  tzDiff
}: SportResults): Promise<{
  events: SportEventItemProcess[];
  pages: Pages;
}> => {
  const request = {
    date,
    page,
    tz_diff: tzDiff,
    ...(id && { sport_id: id }),
    ...(categoryId && { category_id: categoryId }),
    ...(tournamentId && { tournament_id: tournamentId })
  };

  return post(LINEOUT.EVENT_RESULTS, request).then(
    (result) =>
      camelizeKeys(result) as { events: SportEventItemProcess[]; pages: Pages }
  );
};

export const getSportsNames = ({
  date,
  tzDiff
}: {
  date: string;
  tzDiff: number;
}): Promise<SportsNamesResult> => {
  const request = {
    date,
    tz_diff: tzDiff
  };

  return post(LINEOUT.SPORTS_NAMES, request).then(
    (result) => camelizeKeys(result) as SportsNamesResult
  );
};

export const getCategoriesNames = ({
  date,
  sportId,
  tzDiff
}: {
  date: string;
  sportId: number;
  tzDiff: number;
}): Promise<CategoriesNames> => {
  const pathUrl = pathToUrl(LINEOUT.CATEGORIES_NAMES, {
    sportId,
    date,
    tzDiff
  });

  return get(pathUrl).then((result) => camelizeKeys(result) as CategoriesNames);
};

export const getTournamentsNames = ({
  date,
  categoryId,
  tzDiff
}: {
  date: string;
  categoryId: number;
  tzDiff: number;
}): Promise<TournamentsNames> => {
  const pathUrl = pathToUrl(LINEOUT.TOURNAMENTS_NAMES, {
    categoryId,
    date,
    tzDiff
  });

  return get(pathUrl).then(
    (result) => camelizeKeys(result) as TournamentsNames
  );
};
