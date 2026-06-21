export type SportResults = {
  id: number;
  date: string;
  page: number;
  categoryId: number;
  tournamentId: number;
  tzDiff: number;
};

export type SportsNames = Array<{
  sportName: string;
  sportId: number;
}>;

export type SportsNamesResult = {
  filterSports: SportsNames;
};

export type CategoriesNames = Array<{
  categoryName: string;
  categoryId: number;
}>;

export type TournamentsNames = Array<{
  tournamentName: string;
  tournamentId: number;
}>;

export type ScopeData = {
  number: number;
  value: number;
};

export type ScopeItem = {
  scopeData: ScopeData[];
  scopeId: number;
};

export type ByResultType = {
  resultTypeData: ScopeItem[];
  resultTypeId: number;
};

export type Scoreboard = {
  byResultType: ByResultType[];
  total: ScopeItem[];
};

export type Participant = {
  eventId: number;
  eventParticipantId: number;
  participantId: number;
  participantName: string;
  participantNumber: number;
  participantType: string;
  participantMarkDefault: boolean | null;
  participantMarkName: string | null;
  participantMarkShortName: string | null;
  participantCountryId: number;
};

export type EventResultByPeriodItem = {
  scopeId: number;
  resultTypeId: number;
  number: number;
  value: number | string;
};

export type EventResultTotalItem = {
  scopeId: number;
  number: number;
  value: number | string;
};

export type EventResultTotal = {
  byPeriod: EventResultByPeriodItem[];
  total: EventResultTotalItem[];
};

export type SportEventItemProcess = {
  eventName: string;
  categoryName: string;
  tournamentName: string;
  eventDt: string;
  eventDtRaw: string;
  sportName: string;
  eventId: number;
  resultGameTotalResultTotal: string;
  eventResultTotalJson: EventResultTotal;
  sportId: number;
  eventStatusDescName: string;
  scoreboard: Scoreboard;
  eventResultId: number;
  participants: Participant[];
  sportformId: number;
};

export type SportEventItem = {
  eventName: string;
  categoryName: string;
  tournamentTitle: string;
  eventDt: string;
  eventDate: string;
  sportName: string;
  eventId: number;
  totalResult: string;
  sportId: number;
  eventStatusDescName: string;
  scoreboard: Scoreboard;
  eventResultId: number;
  participants: Participant[];
  sportformId: number;
  eventResultTotal?: EventResultTotal;
};

export type Pages = {
  paginatorCurrent: number;
  paginatorPrev: number[];
  paginatorNext: number[];
};

export type Option = {
  id: number;
  name: string;
};

export type ResultsState = {
  sportsName: Option[];
  categoriesName: Option[];
  tournamentsName: Option[];
  filtersChanged: boolean;
  didCancel: boolean;
  currentPage: number;
  events: SportEventItem[];
  pages: Pages;
  sportEventResult: SportEventItem[];
  hasNextPage: boolean;
  offset: number;
  processing: boolean;
};
