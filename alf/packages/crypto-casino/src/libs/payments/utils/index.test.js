import { FILTER_ALL_VALUE } from '@namespace/common';
import { FILTER_ALL_OPTION, FILTER_FIELDS } from '../constants';
import {
  createOption,
  formatData,
  getFilterFieldsConfig,
  mapUiFilterToApiParams,
  normalizeAmount,
  toSnakeCase
} from './index';

describe('getFilterFieldsConfig', () => {
  it('should apply currency options to currency field config', () => {
    const mockRecentCurrencies = [
      {
        value: 'BTC',
        label: 'BTC'
      },
      {
        value: 'ETH',
        label: 'ETH'
      }
    ];
    const expected = [FILTER_ALL_OPTION, ...mockRecentCurrencies];
    const fieldsConfig = getFilterFieldsConfig(mockRecentCurrencies);
    const { options: result } = fieldsConfig[2];
    expect(result).toEqual(expected);
  });
});

describe('toSnakeCase', () => {
  it('should convert object keys to snake_case', () => {
    const obj = { camelCaseKey: 'value' };
    const expected = { camel_case_key: 'value' };
    const result = toSnakeCase(obj);

    expect(result).toEqual(expected);
  });

  it('should return an empty object if input is null or undefined', () => {
    const expected = {};
    const result = toSnakeCase(null);
    expect(toSnakeCase(result)).toEqual(expected);
  });
});

describe('mapUiFilterToApiParams', () => {
  it('should map UI filter to API parameters correctly', () => {
    const uiFilter = {
      [FILTER_FIELDS.CURRENCY]: 'USD',
      [FILTER_FIELDS.DATE_OPTION_ID]: '30',
      [FILTER_FIELDS.TYPE]: 'deposit',
      [FILTER_FIELDS.STATUS]: 'completed'
    };
    const apiParams = {};

    const expected = {
      currency: 'USD',
      history_days: 30,
      direction: 1,
      status: 'completed'
    };

    const result = mapUiFilterToApiParams(uiFilter, apiParams);

    expect(result).toEqual(expected);
  });

  it('should not include fields with FILTER_ALL_VALUE', () => {
    const uiFilter = {
      [FILTER_FIELDS.CURRENCY]: FILTER_ALL_VALUE,
      [FILTER_FIELDS.TYPE]: 'withdrawal'
    };
    const apiParams = {};

    const expected = { direction: -1 };

    const result = mapUiFilterToApiParams(uiFilter, apiParams);

    expect(result).toEqual(expected);
  });
});

describe('createOption', () => {
  it('should create an option object correctly', () => {
    const value = 'USD';
    const expected = { value, label: value };
    const result = createOption(value);

    expect(result).toEqual(expected);
  });
});

describe('formatData', () => {
  const mockT = jest.fn((key) => key);

  it('should format data correctly when direction is 1 (deposit)', () => {
    const source = [
      {
        direction: 1,
        id: '123',
        status: 'completed',
        dt: '2024-11-12T12:00:00Z',
        blockchainId: 'abc-123',
        amount: 100,
        currency: 'USD'
      }
    ];

    const result = formatData(source, mockT);
    const expected = [
      {
        status: 'completed',
        type: 'web.transaction_history.type.deposit',
        amount: expect.any(Object),
        dt: '2024-11-12T12:00:00Z',
        id: expect.any(Object)
      }
    ];

    expect(result).toEqual(expected);
  });

  it('should format data correctly when direction is 0 (withdrawal)', () => {
    const source = [
      {
        direction: 0,
        id: '456',
        status: 'pending',
        dt: '2024-11-12T15:00:00Z',
        amount: 50,
        currency: 'EUR'
      }
    ];

    const result = formatData(source, mockT);
    const expected = [
      {
        status: 'pending',
        type: 'web.transaction_history.type.withdrawal',
        amount: expect.any(Object),
        dt: '2024-11-12T15:00:00Z',
        id: expect.any(Object)
      }
    ];

    expect(result).toEqual(expected);
  });
});

describe('normalizeAmount', () => {
  it('should handle decimal numbers with dot separator', () => {
    expect(normalizeAmount('123.45')).toBe(123.45);
  });

  it('should convert comma separator to dot separator', () => {
    expect(normalizeAmount('123,45')).toBe(123.45);
  });

  it('should handle integer values', () => {
    expect(normalizeAmount('100')).toBe(100);
  });

  it('should handle zero as number', () => {
    expect(normalizeAmount(0)).toBe(0);
  });

  it('should handle zero as string', () => {
    expect(normalizeAmount('0')).toBe(0);
  });

  it('should handle zero with comma separator', () => {
    expect(normalizeAmount('0,0')).toBe(0);
  });

  it('should handle zero with dot separator', () => {
    expect(normalizeAmount('0.0')).toBe(0);
  });

  it('should return NaN for empty string', () => {
    expect(normalizeAmount('')).toBeNaN();
  });

  it('should return NaN for null input', () => {
    expect(normalizeAmount(null)).toBeNaN();
  });

  it('should return NaN for undefined input', () => {
    expect(normalizeAmount(undefined)).toBeNaN();
  });
});
