import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import type { ResultsState } from './types';

export const initialState: ResultsState = {
  sportsName: [],
  categoriesName: [],
  tournamentsName: [],
  filtersChanged: false,
  didCancel: false,
  currentPage: 1,
  events: [],
  pages: {
    paginatorCurrent: 0,
    paginatorPrev: [],
    paginatorNext: []
  },
  sportEventResult: [],
  hasNextPage: false,
  offset: 0,
  processing: true
};

export const useResultsStore = createHookStore<ResultsState>(
  STORE_NAMES.RESULTS,
  initialState
);
