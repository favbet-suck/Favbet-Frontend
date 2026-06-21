export type PeriodKey = 'day' | 'week' | 'month';

export type FormValues = Record<PeriodKey, string>;

export type DepositDynamicValues = {
  depositDay?: string | number;
  depositWeek?: string | number;
  depositMonth?: string | number;
  depositDayCustom?: string;
  depositWeekCustom?: string;
  depositMonthCustom?: string;
};
export type DurationDynamicValues = {
  durationDay?: string | number;
  durationWeek?: string | number;
  durationMonth?: string | number;
  durationDayCustom?: string;
  durationWeekCustom?: string;
  durationMonthCustom?: string;
};
export type Option = {
  title: string;
  value: number | string;
};
export type DepositOptionsByPeriod = Record<PeriodKey, Option[]>;
export type DurationOptionsByPeriod = Record<PeriodKey, Option[]>;
export type MultiPeriodPayload = Array<
  | {
      type: 'deposit_multi_period';
      data: { period: 'day' | 'week' | 'month'; threshold: string }[];
    }
  | {
      type: 'game_activity_multi_period';
      data: { period: 'day' | 'week' | 'month'; threshold: number }[];
    }
>;
