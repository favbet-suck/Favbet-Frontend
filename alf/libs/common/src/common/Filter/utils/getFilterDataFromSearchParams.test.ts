import { DateTime } from 'luxon';
import { useI18nStore } from '@namespace/i18n';
import { DATE_KEYS } from '../constants';
import type { FilterConfig } from '../types';
import { getFilterDataFromSearchParams } from './getFilterDataFromSearchParams';
import { getFilterStoreKeys } from './getFilterStoreKeys';

jest.mock('./getFilterStoreKeys', () => ({
  getFilterStoreKeys: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n')
}));

const getFilterStoreKeysMock = getFilterStoreKeys as jest.Mock;

describe('getFilterDataFromSearchParams', () => {
  it('should call getFilterStoreKeys with the provided filterConfig', () => {
    const searchParams = { param1: 'value1', param2: 'value2' };
    const filterConfig = [
      { key1: 'param1' },
      { key2: 'param2' }
    ] as unknown as FilterConfig;
    getFilterStoreKeysMock.mockReturnValue(['param1', 'param2']);

    getFilterDataFromSearchParams({ searchParams, filterConfig });

    expect(getFilterStoreKeys).toHaveBeenCalledWith(filterConfig);
  });

  it('should return the pick result of matching keys from searchParams', () => {
    getFilterStoreKeysMock.mockReturnValue(['param1', 'param2']);

    const result = getFilterDataFromSearchParams({
      searchParams: {
        param1: 'value1',
        param2: 'value2',
        param3: 'value3'
      },
      filterConfig: []
    });

    expect(result).toEqual({ param1: 'value1', param2: 'value2' });
  });

  it('should return an empty object if no matching keys are found', () => {
    getFilterStoreKeysMock.mockReturnValue(['param1', 'param2']);

    const result = getFilterDataFromSearchParams({
      searchParams: { param4: 'value4' },
      filterConfig: []
    });

    expect(result).toEqual({});
  });

  describe('with dates', () => {
    const TIMEZONE = 'Europe/Kyiv';
    const TEST_DATE = '2013-08-07T14:35:57.123Z';
    const TEST_DATE_TIME = DateTime.fromISO(TEST_DATE).setZone(TIMEZONE);

    it.each(DATE_KEYS)(
      'should return expanded "%s" value if present',
      (dateKey) => {
        useI18nStore.setState({ timezone: TIMEZONE });
        getFilterStoreKeysMock.mockReturnValue(['param1', dateKey]);

        const { param1, [dateKey]: dateValue } = getFilterDataFromSearchParams({
          searchParams: {
            param1: 'value1',
            [dateKey]: TEST_DATE
          },
          filterConfig: []
        });

        expect(param1).toEqual('value1');
        expect(dateValue).not.toBeNull();
        expect(dateValue).toEqual(TEST_DATE_TIME);
      }
    );

    it.each(DATE_KEYS)("should return %s in user's timezone", (dateKey) => {
      useI18nStore.setState({ timezone: 'America/New_York' });
      getFilterStoreKeysMock.mockReturnValue(['param1', dateKey]);

      const { [dateKey]: dateValue } = getFilterDataFromSearchParams({
        searchParams: {
          param1: 'value1',
          [dateKey]: TEST_DATE
        },
        filterConfig: []
      });

      expect(dateValue?.zoneName).toBe('America/New_York');
    });
  });
});
