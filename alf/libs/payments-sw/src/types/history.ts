import { FILTER_FIELDS, FILTER_TYPES } from '../constants/filter';
import { CANCEL_REASONS, STATUS_LABELS } from '../constants/history';

export type Status = keyof typeof STATUS_LABELS;

export type CancelReason = (typeof CANCEL_REASONS)[keyof typeof CANCEL_REASONS];

export type FilterField = (typeof FILTER_FIELDS)[number];

export type FilterType = (typeof FILTER_TYPES)[keyof typeof FILTER_TYPES];

export interface SourceItem {
  id: number;
  objectId: string;
  walletId: string;
  cardMask: string;
  amount: number;
  currency: string;
  details: string;
  serviceId: string;
  isSplittedChild?: boolean;
  checkLink?: string;
  status: Status;
  cancelReason: CancelReason;
  dt: string;
  dtDone: string;
  refundCheckLink?: string;
  type: string;
  cancelAllowed?: boolean;
}
