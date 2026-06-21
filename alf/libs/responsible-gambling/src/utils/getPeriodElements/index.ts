import { periodsMap } from '../../constants';

export const getPeriodElements = (
  periods: string[],
  isDisabled: boolean,
  t: (value: string) => string,
  prefix: string = ''
) =>
  periods.map((key) => ({
    label: t(`${prefix}${periodsMap[key].label}`),
    value: key,
    disabled: isDisabled
  }));
