import { createSelector } from 'reselect';
import {
  createHookStore,
  createUseSelector,
  STORE_NAMES
} from '@namespace/helpers-store';
import { useLiteModeStore } from '@namespace/lite-mode';
import type { SportsBook } from './types';

export const initialState: SportsBook = {
  sportDataState: { dataCachingTime: null, isLoaded: false, lang: '' },
  categoriesAndTournamentsDataState: {},
  isTournamentCategoryReady: false,

  sports: {},

  categories: {},
  categoriesIdsBySportId: {},
  categoriesBySportId: {},

  tournaments: {},
  tournamentsIdsBySportId: {},

  headGroups: {},
  headGroupsBySportId: {},
  marketGroups: [],
  markets: {},
  outcomes: {},
  isHeadGroupsLoaded: false,
  headGroupsDataLanguage: null,

  events: {},
  isEventsLoaded: false,

  topEvents: [],
  filteredByDatePresets: [],
  topPreMatchEventsDataState: { isLoaded: false, lang: '' },
  topPreMatchEvents: [],
  // TODO: isTopEventsLoadDisabled: useLiteModeStore.getState().liteMode breaks SSR build!
  // Reading store state during module initialization
  // causes crash because express-http-context doesn't exist at module load time.
  isTopEventsLoadDisabled:
    process.env.REACT_APP_ENV === 'node'
      ? false
      : useLiteModeStore.getState().liteMode,
  topEventsDataState: { isLoaded: false, lang: '' },

  teasers: [],
  teasersDataState: {}, // todo change logic to use lines[lineKey].isAllEventsLoaded instead
  isTeasersLoading: true,

  favorites: {},
  isFavoritesLoaded: false,

  lines: {},
  eventsToShowByLineKey: {},

  // TODO check if necessary (both)
  limit: 30,
  offset: 30,

  // bullet
  prevLineScore: [],
  // TODO: legacy store field check usage of this field
  sortByFilter: {},
  sportsBookHash: [],

  popularBetEvents: {},
  isLoadedPopularEvents: false
};

export const useSportsbookStore = createHookStore<SportsBook>(
  STORE_NAMES.SPORTSBOOK,
  initialState
);

export const useSportsbookSelector = createUseSelector(useSportsbookStore);

export const createSbSelector = createSelector.withTypes<SportsBook>();
