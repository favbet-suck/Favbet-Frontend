import { flatten, groupBy, isEmpty, sortBy, uniq } from 'lodash-es';
import { getSlidePlatformImage } from '@namespace/cms';
import type { FormFactor } from '@namespace/device';
import type { UnparsedCategory, UnparsedTournament } from '../../api/types';
import { SORT_MAP, SPORT_IDS } from '../../constants';
import { groupByTournament } from '../../utils';
import type {
  ApiEvent,
  ApiTeaserEvent,
  BulletMarketUpdate,
  CategoryId,
  CategoryNode,
  EntityNode,
  Event,
  EventId,
  EventsToShow,
  HeadGroup,
  Lang,
  Line,
  LineKey,
  Market,
  MarketId,
  MarketTemplateId,
  Outcome,
  OutcomeId,
  ParsedTopEvent,
  ServiceId,
  SortEventBy,
  Sport,
  SportId,
  TopEvent,
  TopEventEvent,
  TopEventTournament,
  TournamentId,
  TournamentNode,
  UnparsedHeadGroup
} from '../types';

type SportsWithServiceIdResponse = {
  serviceId: ServiceId;
  sports: Sport[];
};

export const normalizeSports = (
  allSports: SportsWithServiceIdResponse[] = []
) =>
  allSports.reduce<Partial<Record<ServiceId, Sport[]>>>(
    (memo, { serviceId, sports }) => ({
      ...memo,
      [serviceId]: sports
    }),
    {}
  );

type NormalizeEventsEvent = ApiEvent | ApiTeaserEvent;

type CombinedImpossibleEvent = ApiEvent & ApiTeaserEvent;

type NormalizeEventsResult = {
  eventsIds: EventId[];
  events: Record<EventId, Event>;
  markets: Record<MarketId, Market>;
  eventsMarketsIds: Record<EventId, MarketId[]>;
  outcomes: Record<OutcomeId, Outcome>;
};

type NormalizeEvents = (
  events?: NormalizeEventsEvent[],
  params?: { marketsKey?: 'markets' | 'headMarkets' }
) => NormalizeEventsResult;

export const normalizeEvents: NormalizeEvents = (
  events = [],
  { marketsKey = 'headMarkets' } = {}
): NormalizeEventsResult =>
  (events as CombinedImpossibleEvent[]).reduce<NormalizeEventsResult>(
    (acc, event) => {
      const { eventId } = event;
      const { [marketsKey]: markets = [], ...eventWithoutMarkets } = event;
      const { marketsData, marketsIds, outcomes } = markets.reduce<{
        marketsData: Record<MarketId, Market>;
        marketsIds: MarketId[];
        outcomes: Record<OutcomeId, Outcome>;
      }>(
        (memo, { outcomes: marketOutcomes = [], ...market }) => ({
          marketsData: Object.assign(memo.marketsData, {
            [market.marketId]: {
              ...market,
              eventId,
              outcomeIds: marketOutcomes.map(({ outcomeId }) => outcomeId)
            }
          }),
          marketsIds: [...memo.marketsIds, market.marketId],
          outcomes: Object.assign(
            memo.outcomes,
            marketOutcomes.reduce(
              (accOutcome, outcome) => ({
                ...accOutcome,
                [outcome.outcomeId]: outcome
              }),
              {}
            )
          )
        }),
        {
          marketsData: {},
          marketsIds: [],
          outcomes: {}
        }
      );

      return {
        eventsIds: [...acc.eventsIds, eventId],
        events: Object.assign(acc.events, { [eventId]: eventWithoutMarkets }),
        markets: Object.assign(acc.markets, marketsData),
        eventsMarketsIds: Object.assign(acc.eventsMarketsIds, {
          [eventId]: marketsIds
        }),
        outcomes: Object.assign(acc.outcomes, outcomes)
      };
    },
    {
      eventsIds: [],
      events: {},
      markets: {},
      eventsMarketsIds: {},
      outcomes: {}
    }
  );

const normalizeList = <
  T extends Record<string | number, unknown>,
  K extends keyof T & (string | number),
  TId extends T[K] & (string | number)
>(
  list: T[] = [],
  idKey: K
): EntityNode<TId, T> =>
  list.reduce<EntityNode<TId, T>>(
    (memo, item) => {
      const idValue = item[idKey] as TId;

      const data: Record<TId, T> = {
        ...memo.data,
        [idValue as string | number]: item
      };
      const ids = [...memo.ids, idValue];

      return {
        data,
        ids
      };
    },
    { data: {} as Record<TId, T>, ids: [] }
  );

// TODO write proper types for normalizeCategories/normalizeTournaments method group
// @ts-expect-error later
const normalizeCategoriesList = (categories) =>
  normalizeList(categories, 'categoryId');

// @ts-expect-error later
const normalizeTournamentsList = (tournaments) =>
  normalizeList(tournaments, 'tournamentId');

// @ts-expect-error later
const sortList = (list = [], sortPropKey) =>
  [...list].sort(({ [sortPropKey]: a }, { [sortPropKey]: b }) => a - b);

// @ts-expect-error later
const sortCategories = (categories) => sortList(categories, 'categoryWeigh');

// @ts-expect-error later
const sortTournaments = (tournaments) =>
  sortList(tournaments, 'tournamentWeigh');

// @ts-expect-error later
const listByServiceId = (list = [], listKey, normalizeMethod, sortMethod) =>
  list.reduce(
    (memo, { serviceId, [listKey]: listVal }) => ({
      ...memo,
      [serviceId]: normalizeMethod(sortMethod(uniq(flatten(listVal))))
    }),
    {}
  );

// @ts-expect-error later
const categoriesByServiceId = (categories) =>
  listByServiceId(
    categories,
    'categories',
    normalizeCategoriesList,
    sortCategories
  );

// @ts-expect-error later
const tournamentsByServiceId = (tournaments) =>
  listByServiceId(
    tournaments,
    'tournaments',
    normalizeTournamentsList,
    sortTournaments
  );

export type UnparsedCategoriesData = Record<
  ServiceId,
  {
    serviceId: ServiceId;
    categories: UnparsedCategory[];
  }
>;

export const normalizeCategories = (
  categories: UnparsedCategoriesData[] = []
): Partial<Record<ServiceId, CategoryNode>> =>
  categoriesByServiceId(categories);

export type UnparsedTournamentsData = Record<
  ServiceId,
  {
    serviceId: ServiceId;
    categories: UnparsedTournament[];
  }
>;

export const normalizeTournaments = (
  tournaments: UnparsedTournamentsData[] = []
): Partial<Record<ServiceId, TournamentNode>> =>
  tournamentsByServiceId(tournaments);

export const categoriesIdsByServiceId = (
  normalizedCategories: Partial<Record<ServiceId, CategoryNode>>,
  serviceIds: ServiceId[]
): Record<ServiceId, CategoryId[]> =>
  serviceIds.reduce<Record<ServiceId, CategoryId[]>>(
    (memo, serviceId) => ({
      ...memo,
      [serviceId]: normalizedCategories[serviceId]?.ids ?? []
    }),
    {} as Record<ServiceId, CategoryId[]>
  );

export const tournamentsIdsByServiceId = (
  normalizedTournaments: Partial<Record<ServiceId, TournamentNode>> = {}
): Record<ServiceId, TournamentId[]> => ({
  0: normalizedTournaments[0]?.ids ?? [],
  1: normalizedTournaments[1]?.ids ?? []
});

export const normalizeHeadGroups = (
  headGroups: UnparsedHeadGroup[] = []
): Record<SportId, HeadGroup[]> => {
  const groupedHeadGroups = groupBy(headGroups, 'sportId');
  const cyberSportHeadGroups = groupedHeadGroups[SPORT_IDS.CYBERSPORT] || [];

  return {
    ...groupedHeadGroups,
    [SPORT_IDS.CYBERSPORT]: cyberSportHeadGroups.sort(
      (a, b) => a.marketTemplateId - b.marketTemplateId
    )
  };
};

export const normalizeHeadGroupsBySportId = (
  headGroups: Record<SportId, HeadGroup[]> = {}
): Record<SportId, Record<MarketTemplateId, boolean>> =>
  Object.keys(headGroups)
    .map(Number)
    .reduce<Record<SportId, Record<MarketTemplateId, boolean>>>(
      (acc, sportId) => ({
        ...acc,
        [sportId]: headGroups[sportId].reduce<
          Record<MarketTemplateId, boolean>
        >(
          (marketTemplateIds, market) => ({
            ...marketTemplateIds,
            [market.marketTemplateId]: true
          }),
          {}
        )
      }),
      {}
    );

export const normalizeBulletMarket = (
  bulletMarket: BulletMarketUpdate
): Market => {
  const { outcomes = [], marketSuspend, ...rest } = bulletMarket;
  const outcomeIds = outcomes.map(({ outcomeId }) => outcomeId);

  return {
    ...rest,
    outcomeIds,
    marketSuspend: marketSuspend !== 'no'
  };
};

export const sortEventsByMethod = (
  events: Event[],
  method: SortEventBy
): Event[] => {
  switch (method) {
    case SORT_MAP.TOURNAMENT: {
      return sortBy(events, 'tournamentId');
    }

    case SORT_MAP.TIME:
      return sortBy(events, ['eventDt', 'eventLinePosition']);

    case SORT_MAP.MBN:
      return sortBy(events, ['eventGroup', 'eventDt', 'eventLinePosition']);

    default:
      return events;
  }
};

type UnparsedCmdPresetEvent = {
  eventIds: EventId[];
} & Record<PropertyKey, unknown>;

const parsePresetEvent = (events: UnparsedCmdPresetEvent[]): TopEventEvent[] =>
  events.reduce<TopEventEvent[]>((acc, item) => {
    const { eventIds = [], ...rest } = item;

    return [
      ...acc,
      ...eventIds.map((eventId) => ({
        eventId,
        ...(rest as Omit<TopEventEvent, 'eventId'>)
      }))
    ];
  }, []);

type UnparsedCmdPresetTournament = {
  tournamentIds: TournamentId[];
} & Record<PropertyKey, unknown>;

const parsePresetTournaments = (
  tournaments: UnparsedCmdPresetTournament[]
): TopEventTournament[] =>
  tournaments.reduce<TopEventTournament[]>((acc, item) => {
    const { tournamentIds = [], ...rest } = item;

    return [
      ...acc,
      ...tournamentIds.map((tournamentId) => ({
        tournamentId,
        ...(rest as Omit<TopEventTournament, 'tournamentId'>)
      }))
    ];
  }, []);

type UnparsedCmsPreset = Omit<TopEvent, 'events' | 'tournaments'> & {
  events: UnparsedCmdPresetEvent[];
  tournaments: UnparsedCmdPresetTournament[];
};

export const normalizePresets = (
  presets: UnparsedCmsPreset[] = []
): TopEvent[] =>
  presets.map<TopEvent>((preset) => {
    const { presetName, events, tournaments } = preset;

    return {
      ...preset,
      presetId: presetName,
      events: events ? parsePresetEvent(events) : [],
      tournaments: tournaments ? parsePresetTournaments(tournaments) : []
    };
  });

export const parsePreset = (
  data: TopEvent,
  {
    t,
    pageType,
    language
  }: {
    t: (key: string) => string;
    pageType: FormFactor;
    language: Lang;
  }
): ParsedTopEvent => {
  const { translationKey = '' } = data[pageType] || {};

  return {
    ...data,
    icon: getSlidePlatformImage(data, pageType, language),
    translation: t(translationKey)
  };
};

export const selectEvents = (
  events: Record<EventId, Event>,
  line?: Line,
  sortType?: SortEventBy
): Event[] => {
  if (!line || isEmpty(line.eventsIds)) {
    return [];
  }

  const filteredEvents = line.eventsIds.map((id) => events[id]).filter(Boolean);

  return sortType
    ? sortEventsByMethod(filteredEvents, sortType)
    : filteredEvents;
};

export const normalizeEventsToShow = ({
  events,
  lines,
  sortByFilter
}: {
  events: Record<EventId, Event>;
  lines: Record<LineKey, Line>;
  sortByFilter: Record<LineKey, SortEventBy>;
}): Record<LineKey, EventsToShow> =>
  Object.keys(lines).reduce<Record<LineKey, EventsToShow>>((acc, lineKey) => {
    const line = lines[lineKey];
    const sortType = sortByFilter[lineKey];
    const preparedEvents = selectEvents(events, line, sortType);
    const eventsByTournamentsReal = groupByTournament(preparedEvents);

    acc[lineKey] = eventsByTournamentsReal.entries().reduce<EventsToShow>(
      (eventsToShowAcc, [tournamentId, tournamentEvents]) => {
        const { eventsByTournaments, groupedEvents } = eventsToShowAcc;
        const tournamentEventIds = tournamentEvents.map(
          ({ eventId }) => eventId
        );

        eventsByTournaments[tournamentId] = tournamentEventIds;
        groupedEvents.push(tournamentEventIds);

        return eventsToShowAcc;
      },
      { eventsByTournaments: {}, groupedEvents: [] }
    );

    return acc;
  }, {});
