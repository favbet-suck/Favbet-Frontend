import { DateTime } from 'luxon';
import { BetItem } from '../../store';

export type GetBetsHistoryParams = {
  page?: number;
  startDate?: DateTime | null;
  endDate?: DateTime | null;
  dateOptionId?: string;
  startDateDone?: string;
  endDateDone?: string;
  resultStatus?: string;
  cardType?: string | number;
  cardIn?: string;
  cardOut?: string;
  services?: number[];
};

export type GetBetsHistorySocketParams = {
  [key: string]: unknown;
};

export type GetBetsHistoryResponse = {
  elements?: BetItem[];
  totalCount?: number;
};
