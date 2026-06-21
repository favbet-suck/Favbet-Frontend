import type {
  DataLoadState,
  EventId,
  Lang,
  LineKey,
  MarketId,
  MarketTemplateId,
  OutcomeId,
  ServiceId,
  SportId
} from './base';
import type {
  CategoriesBySportId,
  CategoriesIdsBySportId,
  CategoryNode
} from './category';
import type { Event } from './event';
import type { EventsToShow, Line } from './line';
import type { HeadGroup, Market, MarketGroup, Outcome } from './market';
import type { Favorites, PrevEventScore, SortEventBy } from './other';
import type { PopularBetEventsNode } from './popularEvents';
import type { Sport } from './sport';
import type { Teaser } from './teaser';
import type { TopEvent } from './topEvent';
import type { TournamentNode, TournamentsIdsBySportId } from './tournament';

export type SportsBook = {
  sportDataState: DataLoadState;
  categoriesAndTournamentsDataState: Record<SportId, DataLoadState>;
  isTournamentCategoryReady: boolean;

  sports: Partial<Record<ServiceId, Sport[]>>;

  categories: Partial<Record<ServiceId, CategoryNode>>;
  categoriesIdsBySportId: CategoriesIdsBySportId;
  categoriesBySportId: CategoriesBySportId;

  tournaments: Partial<Record<ServiceId, TournamentNode>>;
  tournamentsIdsBySportId: TournamentsIdsBySportId;

  headGroups: Record<SportId, HeadGroup[]>;
  headGroupsBySportId: Record<SportId, Record<MarketTemplateId, boolean>>;
  marketGroups: MarketGroup[];
  markets: Record<MarketId, Market>;
  outcomes: Record<OutcomeId, Outcome>;
  isHeadGroupsLoaded: boolean;
  headGroupsDataLanguage: Lang | null;

  events: Record<EventId, Event>;
  isEventsLoaded: boolean;

  topEvents: TopEvent[];
  filteredByDatePresets: TopEvent[];
  topPreMatchEventsDataState: DataLoadState;
  topPreMatchEvents: TopEvent[];
  isTopEventsLoadDisabled: boolean;
  topEventsDataState: DataLoadState;

  teasers: Teaser[];
  teasersDataState: Record<LineKey, boolean>;
  isTeasersLoading: boolean;

  favorites: Favorites;
  isFavoritesLoaded: boolean;

  lines: Record<LineKey, Line>;
  eventsToShowByLineKey: Record<LineKey, EventsToShow>;

  limit: number;
  offset: number;

  prevLineScore: PrevEventScore[];
  sortByFilter: Record<LineKey, SortEventBy>;
  sportsBookHash: [string?, string?];

  popularBetEvents: Record<SportId, PopularBetEventsNode>;
  isLoadedPopularEvents: boolean;
};
