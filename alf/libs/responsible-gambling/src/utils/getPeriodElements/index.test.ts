import { PERIODS, periodsMap } from '../../constants';
import { getPeriodElements } from './index';

describe('libs/responsible-gambling/src/utils/getPeriodElements', () => {
  const t = (value: string) => `translated:${value}`;

  it('maps period keys to label/value pairs with disabled flag', () => {
    const periods = [PERIODS.DAY, PERIODS.WEEK];

    expect(getPeriodElements(periods, false, t)).toEqual([
      {
        label: `translated:${periodsMap[PERIODS.DAY].label}`,
        value: PERIODS.DAY,
        disabled: false
      },
      {
        label: `translated:${periodsMap[PERIODS.WEEK].label}`,
        value: PERIODS.WEEK,
        disabled: false
      }
    ]);
  });

  it('uses the provided prefix when building labels', () => {
    const periods = [PERIODS.MONTH];

    expect(getPeriodElements(periods, true, t, 'limits.')).toEqual([
      {
        label: `translated:limits.${periodsMap[PERIODS.MONTH].label}`,
        value: PERIODS.MONTH,
        disabled: true
      }
    ]);
  });

  it('returns an empty array when periods is empty', () => {
    expect(getPeriodElements([], false, t)).toEqual([]);
  });

  it('throws when a period key is missing from the map', () => {
    const build = () => getPeriodElements(['unknown-period'], false, t);

    expect(build).toThrow();
  });
});
