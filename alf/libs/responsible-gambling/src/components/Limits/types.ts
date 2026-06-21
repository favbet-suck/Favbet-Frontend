import type { ResponsibleGamblingState } from '../../types';

export interface UserLimitPeriod {
  amount: number | string;
  period: number | string;
}

export interface NewLimitData {
  id?: string;
  type?: string;
  isEnabled?: boolean;
  period?: string | number;
  amount?: number | string;
  availableAmount?: number | string;
  reason?: string;
  advertising?: boolean;
  activeSince?: string | number;
  active_since?: string | number;
  activeTill?: string | number;
  periodEndDt?: string | number;
}

export interface UpdatedLimit {
  id: number;
  type: string;
  period: number | string;
  activeTill: string | number;
  activeSince: string | number;
  amount: string | number;
}

export type ResponsibleGamblingType = keyof Omit<
  ResponsibleGamblingState,
  'limitsData'
>;
