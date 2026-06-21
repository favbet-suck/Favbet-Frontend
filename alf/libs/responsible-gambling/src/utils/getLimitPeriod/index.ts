import { PERIODS, periodsMap } from '../../constants';

export const getLimitPeriod = (delta?: number | string): string | undefined => {
  if (!delta) {
    return PERIODS.INDEFINITE;
  }
  const period = Object.entries(periodsMap).find(
    ([, p]) => p.delta === delta || p.label === delta
  );
  const [idx] = period || [];
  return idx || undefined;
};
