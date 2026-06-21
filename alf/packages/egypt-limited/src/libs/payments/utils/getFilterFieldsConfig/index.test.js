import { DateSelect } from '@namespace/common';
import {
  DATES_OPTION_FILTER,
  FILTER_ALL_OPTION,
  FILTER_FIELDS,
  INITIAL_DATE_FILTER_FIELD_STATE,
  TRANSACTIONS_STATUS_FILTER,
  TRANSACTIONS_TYPE_FILTER
} from '../../constants';
import { getFilterFieldsConfig } from './index';

describe('getFilterFieldsConfig', () => {
  it('should return five filter fields', () => {
    const amountFilterOptions = [
      { value: '>100', label: '>100' },
      { value: '>1000', label: '>1000' }
    ];
    const usedSidList = [
      { value: 'wallet1', label: 'Wallet 1' },
      { value: 'wallet2', label: 'Wallet 2' }
    ];

    const result = getFilterFieldsConfig({
      amountFilterOptions,
      usedSidList
    });

    expect(result).toHaveLength(5);
  });

  it('should return correct status filter configuration', () => {
    const result = getFilterFieldsConfig({ usedSidList: [] });

    expect(result[0]).toEqual({
      key: FILTER_FIELDS.STATUS,
      'data-role': 'payments-state-filter',
      label: 'web.transaction_history.filter.status',
      options: TRANSACTIONS_STATUS_FILTER
    });
  });

  it('should return correct type filter configuration', () => {
    const result = getFilterFieldsConfig({ usedSidList: [] });

    expect(result[1]).toEqual({
      key: FILTER_FIELDS.TYPE,
      'data-role': 'payments-type-filter',
      label: 'web.transaction_history.filter.type',
      options: TRANSACTIONS_TYPE_FILTER
    });
  });

  it('should return correct wallet filter configuration', () => {
    const usedSidList = [
      { value: 'wallet1', label: 'Wallet 1' },
      { value: 'wallet2', label: 'Wallet 2' }
    ];

    const result = getFilterFieldsConfig({ usedSidList });

    expect(result[2]).toEqual({
      key: FILTER_FIELDS.WALLET,
      'data-role': 'payments-wallet-filter',
      label: 'web.transaction_history.filter.wallet',
      options: [
        {
          ...FILTER_ALL_OPTION,
          label: 'web.balance.deposithistory.filter_all'
        },
        ...usedSidList
      ]
    });
  });

  it('should return correct amount filter configuration', () => {
    const amountFilterOptions = [
      { value: '>100', label: '>100' },
      { value: '>1000', label: '>1000' }
    ];

    const result = getFilterFieldsConfig({
      amountFilterOptions,
      usedSidList: []
    });

    expect(result[3]).toEqual({
      key: FILTER_FIELDS.AMOUNT,
      'data-role': 'payments-amount-filter',
      label: 'web.transaction_history.filter.amount',
      options: amountFilterOptions
    });
  });

  it('should return correct date filter configuration', () => {
    const result = getFilterFieldsConfig({ usedSidList: [] });

    expect(result[4]).toEqual({
      key: FILTER_FIELDS.DATE_OPTION_ID,
      'data-role': 'payments-dateOptionId-filter',
      label: 'web.transaction_history.filter.date',
      options: DATES_OPTION_FILTER,
      defaultValue: INITIAL_DATE_FILTER_FIELD_STATE,
      Component: DateSelect
    });
  });

  it('should handle empty amountFilterOptions', () => {
    const usedSidList = [{ value: 'wallet1', label: 'Wallet 1' }];

    const result = getFilterFieldsConfig({
      amountFilterOptions: [],
      usedSidList
    });

    expect(result[3].options).toEqual([]);
  });

  it('should handle default empty amountFilterOptions when not provided', () => {
    const usedSidList = [{ value: 'wallet1', label: 'Wallet 1' }];

    const result = getFilterFieldsConfig({ usedSidList });

    expect(result[3].options).toEqual([]);
  });

  it('should include FILTER_ALL_OPTION as first wallet option', () => {
    const usedSidList = [
      { value: 'wallet1', label: 'Wallet 1' },
      { value: 'wallet2', label: 'Wallet 2' }
    ];

    const result = getFilterFieldsConfig({
      usedSidList
    });

    const walletFilter = result.find(
      (field) => field.key === FILTER_FIELDS.WALLET
    );

    expect(walletFilter.options[0]).toEqual({
      ...FILTER_ALL_OPTION,
      label: 'web.balance.deposithistory.filter_all'
    });
  });

  it('should include usedSidList after FILTER_ALL_OPTION in wallet options', () => {
    const usedSidList = [
      { value: 'wallet1', label: 'Wallet 1' },
      { value: 'wallet2', label: 'Wallet 2' }
    ];

    const result = getFilterFieldsConfig({
      usedSidList
    });

    const walletFilter = result.find(
      (field) => field.key === FILTER_FIELDS.WALLET
    );

    expect(walletFilter.options.slice(1)).toEqual(usedSidList);
  });

  it('should set DateSelect component for date filter', () => {
    const usedSidList = [];

    const result = getFilterFieldsConfig({ usedSidList });

    const dateFilter = result.find(
      (field) => field.key === FILTER_FIELDS.DATE_OPTION_ID
    );

    expect(dateFilter.Component).toBe(DateSelect);
  });

  it('should set default value for date filter', () => {
    const usedSidList = [];

    const result = getFilterFieldsConfig({ usedSidList });

    const dateFilter = result.find(
      (field) => field.key === FILTER_FIELDS.DATE_OPTION_ID
    );

    expect(dateFilter.defaultValue).toBe(INITIAL_DATE_FILTER_FIELD_STATE);
  });

  it('should return filter fields with correct keys', () => {
    const result = getFilterFieldsConfig({ usedSidList: [] });

    expect(result.map((field) => field.key)).toEqual([
      FILTER_FIELDS.STATUS,
      FILTER_FIELDS.TYPE,
      FILTER_FIELDS.WALLET,
      FILTER_FIELDS.AMOUNT,
      FILTER_FIELDS.DATE_OPTION_ID
    ]);
  });

  it('should use correct data roles for each filter', () => {
    const result = getFilterFieldsConfig({ usedSidList: [] });

    expect(result.map((field) => field['data-role'])).toEqual([
      'payments-state-filter',
      'payments-type-filter',
      'payments-wallet-filter',
      'payments-amount-filter',
      'payments-dateOptionId-filter'
    ]);
  });
});
