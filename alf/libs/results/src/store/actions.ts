import { type BaseStore, makeActions } from '@namespace/helpers-store';
import {
  getCategoriesNames,
  getSportsEventResults,
  getSportsNames,
  getTournamentsNames
} from '../api';
import {
  mappedSportsNames,
  mappedTournamentsNames,
  normalizePages,
  processEvents,
  sortDataCategories
} from './normalize';
import { useResultsStore } from './store';
import type { ResultsState, SportResults } from './types';

export const actionsCreator = ({ setState }: BaseStore<ResultsState>) => ({
  GET_SPORTS_NAME: async (date: string, tzDiff: number) => {
    try {
      const names = await getSportsNames({
        date,
        tzDiff
      });
      const mappedNames = mappedSportsNames(names.filterSports);

      setState({ sportsName: mappedNames });
    } catch (error) {
      console.error(error);
    }
  },
  GET_CATEGORIES: async (date: string, sportId: number, tzDiff: number) => {
    try {
      const categories = await getCategoriesNames({
        date,
        sportId,
        tzDiff
      });
      setState({ categoriesName: sortDataCategories(categories) });
    } catch (error) {
      console.error(error);
    }
  },
  GET_TOURNAMENTS: async (date: string, categoryId: number, tzDiff: number) => {
    try {
      const tournaments = await getTournamentsNames({
        date,
        categoryId,
        tzDiff
      });
      const mappedNames = mappedTournamentsNames(tournaments);

      setState({ tournamentsName: mappedNames });
    } catch (error) {
      console.error(error);
    }
  },
  GET_SPORT_RESULTS: async ({
    id,
    date,
    page = 1,
    categoryId,
    tournamentId,
    tzDiff
  }: SportResults) => {
    setState({ processing: true });

    try {
      const { events, pages } = await getSportsEventResults({
        date,
        id,
        page,
        categoryId,
        tournamentId,
        tzDiff
      });
      const { hasNextPage } = normalizePages(pages);

      setState((state) => {
        return {
          sportEventResult:
            state.currentPage > 1
              ? [...state.sportEventResult, ...processEvents(events)]
              : processEvents(events),
          hasNextPage
        };
      });
    } catch (error) {
      console.error(error);
    } finally {
      setState({ processing: false });
    }
  },
  SET_CURRENT_PAGE: (page: number) => {
    setState({ currentPage: page + 1 });
  },
  RESET_SPORT: () => {
    setState({ currentPage: 1, events: [], sportEventResult: [] });
  }
});

export const resultsActions = makeActions(actionsCreator, useResultsStore);
