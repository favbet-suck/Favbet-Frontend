import { DateTime } from 'luxon';
import {
  DATE_KEYS,
  FILTER_ALL_VALUE,
  getDateOptionIdDates
} from '@namespace/common';
import { prepareParams } from './prepareParams';

const DATE_KEYS_MAP = [
  [DATE_KEYS[0], 'dt_start'],
  [DATE_KEYS[1], 'dt_end']
];

jest.mock('@namespace/i18n', () => ({
  DATE_FORMATS_TYPES: jest.requireActual('@namespace/i18n').DATE_FORMATS_TYPES
}));

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  getDateOptionIdDates: jest.fn(() => ({}))
}));

const dateOptionIdDates = {
  startDate: DateTime.fromISO('2025-06-23'),
  endDate: DateTime.fromISO('2025-06-25')
};

describe('prepareParams', () => {
  const TEST_DATE = '2025-06-24T01:30:45.123Z';

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(TEST_DATE));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    getDateOptionIdDates.mockReturnValue({});
  });

  it('should return default page when no params provided', () => {
    expect(prepareParams({})).toEqual({ page: 1, service_id: [] });
  });

  it.each(DATE_KEYS_MAP)(
    'should include %s if provided',
    (dateKey, dateCallKey) => {
      getDateOptionIdDates.mockReturnValue({
        [dateKey]: DateTime.fromISO('2024-03-20')
      });

      expect(
        prepareParams({ [dateKey]: DateTime.fromISO('2024-03-20') })
      ).toEqual({
        page: 1,
        [dateCallKey]: '2024-03-20 00:00:00',
        service_id: []
      });
    }
  );

  it('should call getDateOptionIdDates with dateOptionId', () => {
    prepareParams({ dateOptionId: '2' });

    expect(getDateOptionIdDates).toHaveBeenCalledWith('2', {
      startDateProp: undefined,
      endDateProp: undefined
    });
  });

  it('should expand date values if dateOptionId present', () => {
    getDateOptionIdDates.mockReturnValue(dateOptionIdDates);
    expect(prepareParams({ dateOptionId: '2' })).toEqual({
      dt_start: '2025-06-23 00:00:00',
      dt_end: '2025-06-25 00:00:00',
      page: 1,
      service_id: []
    });
  });

  it('excludes resultStatus if it is FILTER_ALL_VALUE', () => {
    expect(prepareParams({ resultStatus: FILTER_ALL_VALUE })).toEqual({
      page: 1,
      service_id: []
    });
  });

  it('includes resultStatus if it is defined and not FILTER_ALL_VALUE', () => {
    expect(prepareParams({ resultStatus: 'won' })).toEqual({
      page: 1,
      result_status: 'won',
      service_id: []
    });
  });

  it('converts cardType 3 to [3, 4] for multisystems', () => {
    expect(prepareParams({ cardType: '3' })).toEqual({
      page: 1,
      cardcontainer_cc_type: [3, 4],
      service_id: []
    });
  });

  it('converts cardType to a number otherwise', () => {
    expect(prepareParams({ cardType: '5' })).toEqual({
      page: 1,
      cardcontainer_cc_type: 5,
      service_id: []
    });
  });

  it('includes sum_in_up when cardIn contains >', () => {
    expect(prepareParams({ cardIn: '>100' })).toEqual({
      page: 1,
      sum_in_up: 100,
      service_id: []
    });
  });

  it('includes sum_out_lower when cardOut contains <', () => {
    expect(prepareParams({ cardOut: '<50' })).toEqual({
      page: 1,
      sum_out_lower: 50,
      service_id: []
    });
  });

  it('includes service_id when services are provided', () => {
    expect(prepareParams({ services: [1, 2, 3] })).toEqual({
      page: 1,
      service_id: [1, 2, 3]
    });
  });
});
