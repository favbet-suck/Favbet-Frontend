import { PERIODS } from '../../constants';
import { getPeriodsFromConfig } from './index';

describe('libs/responsible-gambling/src/utils/getPeriodsFromConfig', () => {
  const allPeriods = [PERIODS.DAY, PERIODS.WEEK, PERIODS.MONTH];

  it('returns all periods excluding excludedPeriods when provided', () => {
    const defaultPeriods = [PERIODS.DAY, PERIODS.WEEK];
    const config = {
      excludedPeriods: [PERIODS.WEEK],
      includedPeriods: [PERIODS.MONTH]
    };

    expect(getPeriodsFromConfig(defaultPeriods, config, allPeriods)).toEqual([
      PERIODS.DAY,
      PERIODS.MONTH
    ]);
  });

  it('filters by includedPeriods when excludedPeriods is empty', () => {
    const defaultPeriods = [PERIODS.DAY, PERIODS.WEEK];
    const config = { includedPeriods: [PERIODS.MONTH, PERIODS.DAY] };

    expect(getPeriodsFromConfig(defaultPeriods, config, allPeriods)).toEqual([
      PERIODS.DAY,
      PERIODS.MONTH
    ]);
  });

  it('falls back to defaultPeriods when includedPeriods is missing', () => {
    const defaultPeriods = [PERIODS.DAY, PERIODS.MONTH];

    expect(getPeriodsFromConfig(defaultPeriods, {}, allPeriods)).toEqual([
      PERIODS.DAY,
      PERIODS.MONTH
    ]);
  });

  it('ignores periods not present in allPeriodsList', () => {
    const defaultPeriods = [PERIODS.DAY, PERIODS.WEEK];
    const config = {
      includedPeriods: [PERIODS.DAY, 'unknown-period'],
      excludedPeriods: []
    };

    expect(getPeriodsFromConfig(defaultPeriods, config, allPeriods)).toEqual([
      PERIODS.DAY
    ]);
  });
});
