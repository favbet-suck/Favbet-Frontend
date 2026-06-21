import {
  CategoriesNames,
  Pages,
  SportEventItem,
  SportEventItemProcess,
  SportsNames,
  TournamentsNames
} from '../types';

export const mappedSportsNames = (names: SportsNames) =>
  [...names].map(({ sportName, sportId }) => ({
    name: sportName,
    id: sportId
  }));

export const mappedTournamentsNames = (tournaments: TournamentsNames = []) =>
  (tournaments || []).map(({ tournamentName, tournamentId }) => ({
    name: tournamentName,
    id: tournamentId
  }));

export const processEvents = (
  events: SportEventItemProcess[] = []
): SportEventItem[] =>
  events.map(
    ({
      eventName,
      tournamentName: tournamentTitle,
      eventDtRaw: eventDate,
      eventDt,
      eventId,
      sportName,
      categoryName,
      sportId,
      resultGameTotalResultTotal: totalResult,
      eventResultTotalJson: eventResultTotal,
      eventStatusDescName,
      scoreboard,
      eventResultId,
      participants,
      sportformId
    }) => ({
      eventName,
      categoryName,
      tournamentTitle,
      eventDt,
      eventDate,
      sportName,
      eventId,
      totalResult,
      sportId,
      eventResultTotal,
      eventStatusDescName,
      scoreboard,
      eventResultId,
      participants,
      sportformId
    })
  );

export const normalizePages = (pages: Pages) => {
  return {
    hasNextPage: Boolean(pages?.paginatorNext?.length)
  };
};

export const sortDataCategories = (data: CategoriesNames) =>
  [...data]
    .sort((a, b) => (a.categoryName < b.categoryName ? -1 : 1))
    .map(({ categoryName, categoryId }) => ({
      name: categoryName,
      id: categoryId
    }));
