import { PaymentType } from '../../types/common';
import {
  ADD_HISTORY,
  DATA_FETCHING,
  RESET_HISTORY,
  SET_DATA_TYPE,
  SET_FETCHING_ERROR,
  UPDATE_HISTORY
} from './constants';

interface HistoryData {
  data: unknown[];
  totalPages: number;
  page: number;
  dataType: PaymentType | 'bonuses' | null;
  isFetching: boolean;
  isFetchingError: boolean;
}

type ActionType =
  | typeof ADD_HISTORY
  | typeof DATA_FETCHING
  | typeof RESET_HISTORY
  | typeof SET_DATA_TYPE
  | typeof SET_FETCHING_ERROR
  | typeof UPDATE_HISTORY;

export type HistoryDataPayload = Partial<HistoryData>;

export interface Action<T = HistoryDataPayload> {
  type: ActionType;
  payload?: T;
}
