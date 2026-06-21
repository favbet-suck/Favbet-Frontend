import { MODE, SPORT_IDS } from '../../constants';
import type { SportsBook } from '../types';
import {
  MockCategoriesIds,
  MockCategoryA,
  MockCategoryB,
  MockCategoryC,
  MockCategoryD
} from './category';
import { MockEventA, MockEventB, MockEventToShowByLineKeyState } from './event';
import { MockLinesState } from './lines';
import { MockMarketA } from './market';
import { MockOutcomeA } from './outcome';
import { MockSortByFilterState } from './sortByFilter';
import { MockSportA } from './sport';
import { MockTopEvents } from './topEvents';
import { MockTopPreMatchEvents } from './topPreMatchEvents';
import { MockTournamentA, MockTournamentIds } from './tournaments';

type SportsBookMock = SportsBook & {
  categories: Required<SportsBook['categories']>;
  tournaments: Required<SportsBook['tournaments']>;
};

export const MockStore: SportsBookMock = {
  categories: {
    [MODE.PRE_MATCH]: {
      data: {
        [MockCategoryA.categoryId]: MockCategoryA,
        [MockCategoryB.categoryId]: MockCategoryB
      },
      ids: MockCategoriesIds
    },
    [MODE.IN_PLAY]: {
      data: {
        [MockCategoryA.categoryId]: MockCategoryC,
        [MockCategoryB.categoryId]: MockCategoryD
      },
      ids: [MockCategoryC.categoryId, MockCategoryD.categoryId]
    }
  },
  categoriesIdsBySportId: {
    [SPORT_IDS.SOCCER]: {
      [MODE.PRE_MATCH]: MockCategoriesIds,
      [MODE.IN_PLAY]: MockCategoriesIds
    },
    [SPORT_IDS.CYBERSPORT]: {
      [MODE.PRE_MATCH]: MockCategoriesIds,
      [MODE.IN_PLAY]: MockCategoriesIds
    }
  },
  categoriesBySportId: {
    [MockSportA.sportId]: {
      lang: 'en',
      normalizedCategories: {
        [SPORT_IDS.SOCCER]: {
          data: {
            [MockCategoryA.categoryId]: MockCategoryA,
            [MockCategoryB.categoryId]: MockCategoryB
          },
          ids: MockCategoriesIds
        }
      }
    }
  },
  tournaments: {
    [MODE.PRE_MATCH]: {
      data: {
        [MockTournamentA.tournamentId]: MockTournamentA
      },
      ids: MockTournamentIds
    },
    [MODE.IN_PLAY]: {
      data: {},
      ids: MockTournamentIds
    }
  },
  sports: {
    [MODE.PRE_MATCH]: [MockSportA],
    [MODE.IN_PLAY]: [MockSportA]
  },
  sportDataState: {
    isLoaded: true,
    lang: 'en',
    dataCachingTime: 1617152000000
  },
  events: {
    [MockEventA.eventId]: MockEventA,
    [MockEventB.eventId]: MockEventB
  },
  markets: {
    [MockMarketA.marketId]: MockMarketA
  },
  outcomes: {
    [MockOutcomeA.outcomeId]: MockOutcomeA
  },
  eventsToShowByLineKey: MockEventToShowByLineKeyState,
  lines: MockLinesState,
  sortByFilter: MockSortByFilterState,
  topPreMatchEvents: MockTopPreMatchEvents,
  topEvents: MockTopEvents,
  favorites: {
    categories: [MockCategoryA.categoryId, MockCategoryB.categoryId],
    events: [MockEventA.eventId],
    sports: [MockSportA.sportId]
  }
} as unknown as SportsBookMock; // todo add all props
