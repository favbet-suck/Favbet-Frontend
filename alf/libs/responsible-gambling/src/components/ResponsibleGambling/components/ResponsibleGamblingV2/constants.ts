import {
  DepositDynamicValues,
  DurationDynamicValues,
  PeriodKey
} from './types';

export const DAY = 'day';
export const WEEK = 'week';
export const MONTH = 'month';
export const PERIODS: PeriodKey[] = [DAY, WEEK, MONTH];

export const DEPOSIT_DAY = 'depositDay';
export const DEPOSIT_WEEK = 'depositWeek';
export const DEPOSIT_MONTH = 'depositMonth';

export const DEPOSIT_PERIOD_TO_SELECT: Record<
  PeriodKey,
  keyof DepositDynamicValues
> = {
  day: DEPOSIT_DAY,
  week: DEPOSIT_WEEK,
  month: DEPOSIT_MONTH
};

export const DEPOSIT_PERIOD_TO_CUSTOM: Record<
  PeriodKey,
  keyof DepositDynamicValues
> = {
  day: 'depositDayCustom',
  week: 'depositWeekCustom',
  month: 'depositMonthCustom'
};

export const DURATION_DAY = 'durationDay';
export const DURATION_WEEK = 'durationWeek';
export const DURATION_MONTH = 'durationMonth';

export const DURATION_PERIOD_TO_SELECT: Record<
  PeriodKey,
  keyof DurationDynamicValues
> = {
  day: DURATION_DAY,
  week: DURATION_WEEK,
  month: DURATION_MONTH
};

export const DURATION_PERIOD_TO_CUSTOM: Record<
  PeriodKey,
  keyof DurationDynamicValues
> = {
  day: 'durationDayCustom',
  week: 'durationWeekCustom',
  month: 'durationMonthCustom'
};
