import { DateTime } from 'luxon';
import { PlatformType } from '@namespace/games/src/types';
import { CasinoBetResultStatus } from '../constants';

export type BetId = number | string;

export type Bet = {
  carditemCalcByHand: number;
  carditemResult: string;
  carditemResultText: string;
  categoryName: string;
  deadHeat: unknown;
  effectiveCoef: unknown;
  eventDt: number;
  eventId: number;
  eventName: string;
  fixed: boolean;
  marketId: number;
  marketName: string;
  marketTemplateId: string;
  outcomeCoef: number;
  outcomeId: number;
  outcomeName: string;
  resultTotal: string;
  resultTypeName: string;
  serviceId: number | string;
  sportId: number;
  sportName: string;
  tournamentName: string;
};

export type BetElement = Partial<Bet> & {
  eventGroup?: string;
  isShowEventGroup?: boolean;
  isBonus?: boolean;
  categoryId?: number | string;
};

export type BetItem = {
  cardId?: BetId;
  cardcontainerCcType?: number;
  cardCoefType?: string;
  cardCoef?: number;
  cardCurrency?: string;
  cardDt?: number;
  payBlock?: boolean;
  elements?: BetElement[];
  cardResult?: string;
  cardResultText?: string;
  cardFlag?: number;
  riskFree?: boolean;
  cardSumWin?: number | string;
  cardSumIn?: number | string;
  cardSumOut?: number | string;
  expressEventsCount?: number;
  eventsCount?: number;
  listOfVariants?: Array<number | string> | null;
  effectiveCoefMultiple?: number;
  cryptoSum?: number | string;
  cryptoCurrency?: string;
  cryptoRate?: number | string;
  secondChanceCandidate?: boolean;
  flags?: number;
  cashout?:
    | { code: number; message: string }
    | { cashoutSum: number | string }
    | null;
  extra?: {
    taxSumOut?: number | string;
    cardSumIn?: number | string;
  };
};

export type BetsMap = Record<BetId, BetItem>;

export type BetsListState = {
  ids: BetId[];
  data: BetsMap;
};

export type ExpressDayEvent = {
  outcome_coef: number;
  outcome_id?: BetId;
};

export type ExpressDayItem = {
  express_day_id: BetId;
  events: ExpressDayEvent[];
};

export type ExpressDayState = {
  ids: BetId[];
  data: Record<BetId, ExpressDayItem>;
  coefs: Record<BetId, number>;
  id?: BetId;
};

export type FilterOption = {
  label: string;
  value: number | string;
  providerId?: number | string;
};

export type FilterData = {
  gamesName: FilterOption[];
  providersName: FilterOption[];
};

export type CasinoBetBase = {
  internalRoundId?: BetId;
  createdAt?: number | string;
  status?: CasinoBetResultStatus | string;
  walletType?: string;
  betSum?: string | number;
  wins?: Array<string | number>;
  freeSpinWins?: Array<string | number>;
  jackpotWins?: Array<string | number>;
  tournamentWins?: Array<string | number>;
  refunds?: Array<string | number>;
  canceled?: Array<string | number>;
  providerTotalBet?: string | number;
  providerFreeSpinWins?: Array<string | number>;
  providerJackpotWins?: Array<string | number>;
  providerTournamentWins?: Array<string | number>;
  providerWins?: Array<string | number>;
  providerRefunds?: Array<string | number>;
};

export type CasinoBetNormalized = {
  internalRoundId?: BetId;
  createdAt?: number | string;
  status?: CasinoBetResultStatus | string;
  walletType?: string;
  betSum?: number;
  wins?: number[];
  freeSpinWins?: number[];
  jackpotWins?: number[];
  tournamentWins?: number[];
  refunds?: number[];
  canceled?: number[];
  providerTotalBet?: string | number;
  providerFreeSpinWins?: Array<string | number>;
  providerJackpotWins?: Array<string | number>;
  providerTournamentWins?: Array<string | number>;
  providerWins?: Array<string | number>;
  providerRefunds?: Array<string | number>;
};

export type CasinoRoundData = {
  id?: string;
  internalGameId?: number;
  date?: string;
  roundDt?: number;
  hasMore?: boolean;
  gameName?: string;
  gameId?: number;
  launchGameId?: number | string;
  providerId?: number | string;
  providerName?: string;
  serviceId?: number | string;
  bets: CasinoBetBase[];
};

export type CasinoRoundDataNormalized = Omit<CasinoRoundData, 'bets'> & {
  bets: CasinoBetNormalized[];
};

export type NormalizedBets = {
  data: BetsMap;
  ids: BetId[];
};

export type CasinoHistoryFilter = {
  dateOptionId?: string;
  startDate?: DateTime | null;
  endDate?: DateTime | null;
  gameId?: string | number | null;
  serviceId?: string | number | null;
  categoryId?: string | number | null;
  page?: number;
  limit?: number;
} & Record<string, unknown>;

export type CasinoGameRoundsFilter = {
  startDate?: string | number | null;
  endDate?: string | number | null;
  gameId?: string | number | null;
  categoryId?: string | number | null;
  page?: number;
  limit?: number;
} & Record<string, unknown>;

export type CasinoHistoryOptions = {
  lang?: string;
  platform?: PlatformType;
};

export type FetchFilterDataArgs = {
  dateOptionId?: string;
  categoryId?: string | number | null;
  lang?: string;
  platform?: PlatformType;
};

export type BetsState = {
  expressDay: ExpressDayState;
  isBetsFetching: boolean;
  bets: BetsListState;
  casinoBetsHistory: CasinoRoundDataNormalized[];
  details: BetsMap;
  multiSystemDetails: BetsMap;
  roundData: CasinoRoundData[];
  gameRounds: CasinoBetNormalized[];
  filterData: FilterData;
  gameRoundsName: { gameName: string; providerName: string };
  providersName: FilterOption[];
  isEmptyBets: boolean;
  isShowMoreRounds: boolean;
  betsCount: number;
};

export type BetsGame = {
  gameName: string;
  gameId: number;
  launchGameId?: number | string;
  providerId: number | string;
  [key: string]: unknown;
};

export type BetsProvider = {
  providerId: number | string;
  providerName: string;
  serviceId: number | string;
  [key: string]: unknown;
};

export type BetsNormalizedRound = CasinoRoundData & {
  amount?: string | number;
  currency?: string;
  move?: number;
  payout?: string;
};

export type CmsGame = {
  gameName: string;
  launchGameId?: string | number;
  providerId: number | string;
};

export type PlexGame = {
  name: string;
  launchId: string | number;
  providerId: number | string;
};

export type PlexProvider = {
  enabled?: boolean;
  logoColored: string;
  id: number | string;
  logo: string;
  name: string;
  serviceId: number | string;
  tag?: string;
};

export type FetchGamesByLaunchIdsArgs = {
  launchIds: Array<string | number>;
  lang?: string;
  platform?: PlatformType;
};

export type FetchGameAndPrepareArgs = {
  launchId: string | number;
  lang?: string;
  platform?: PlatformType;
};
