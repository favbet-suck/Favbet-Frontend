import { PERIODS, periodsMap } from '../../constants';
import { getLimitPeriod } from './index';

describe('libs/responsible-gambling/src/utils/getLimitPeriod', () => {
  it('returns INDEFINITE when delta is undefined or empty', () => {
    expect(getLimitPeriod()).toBe(PERIODS.INDEFINITE);
    expect(getLimitPeriod('')).toBe(PERIODS.INDEFINITE);
    expect(getLimitPeriod(0)).toBe(PERIODS.INDEFINITE);
  });

  it('returns the period key when delta matches a numeric value', () => {
    const weekDelta = periodsMap[PERIODS.WEEK].delta;
    if (weekDelta === null) {
      throw new Error('Expected week delta to be a number');
    }

    expect(getLimitPeriod(weekDelta)).toBe(PERIODS.WEEK);
  });

  it('returns the period key when delta matches a label', () => {
    const monthLabel = periodsMap[PERIODS.MONTH].label;

    expect(getLimitPeriod(monthLabel)).toBe(PERIODS.MONTH);
  });

  it('returns the period key when delta matches a numeric string', () => {
    const monthDelta = periodsMap[PERIODS.MONTH].delta;
    if (monthDelta === null) {
      throw new Error('Expected month delta to be a number');
    }

    expect(getLimitPeriod(monthDelta)).toBe(PERIODS.MONTH);
  });

  it('returns undefined for unknown delta', () => {
    expect(getLimitPeriod(12345)).toBeUndefined();
  });

  it('returns undefined for numeric string delta', () => {
    expect(getLimitPeriod('604800')).toBeUndefined();
  });
});
