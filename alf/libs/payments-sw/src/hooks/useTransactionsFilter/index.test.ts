import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { FILTER_ALL_VALUE } from '@namespace/common';
import { getFilterFieldsConfig } from '../../utils/history';
import { useTransactionsFilter } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {
      transactionFilters: {
        customDateRange: {
          minDateFromOffset: -7776000
        }
      }
    }
  })
}));

jest.mock('../useUserPaymentMethodsHistory', () => ({
  useUserPaymentMethodsHistory: jest.fn().mockReturnValue([
    { value: 'card1', label: 'card1' },
    { value: 'card2', label: 'card2' }
  ])
}));

jest.mock('../../utils/history', () => ({
  getFilterFieldsConfig: jest.fn()
}));

describe('useTransactionsFilter', () => {
  it('should initialize filter state correctly', () => {
    const { result } = renderHook(() =>
      useTransactionsFilter({
        amountFilterOptions: [],
        type: 'deposit'
      })
    );

    expect(result.current.filter).toEqual({
      status: FILTER_ALL_VALUE,
      dateOptionId: '2',
      wallet: FILTER_ALL_VALUE,
      amount: FILTER_ALL_VALUE
    });
  });

  it('should reset filter state when type changes', () => {
    const { result, rerender } = renderHook(
      ({ type }: { type: 'deposit' | 'withdraw' }) =>
        useTransactionsFilter({
          amountFilterOptions: [],
          type
        }),
      {
        initialProps: { type: 'deposit' }
      }
    );

    act(() => {
      result.current.setFilter({
        ...result.current.filter,
        status: 'new-status'
      });
    });

    expect(result.current.filter.status).toBe('new-status');

    rerender({ type: 'withdraw' });

    expect(result.current.filter.status).toBe(FILTER_ALL_VALUE);
  });

  it('should pass correct maxMinDate to getFilterFieldsConfig', () => {
    const { result } = renderHook(() =>
      useTransactionsFilter({
        amountFilterOptions: [],
        type: 'deposit'
      })
    );

    const { getFieldsConfig } = result.current;

    getFieldsConfig();

    expect(getFilterFieldsConfig).toHaveBeenCalledWith(
      expect.objectContaining({ maxMinDate: { seconds: 7776000 } })
    );
  });

  it('should pass undefined maxMinDate to getFilterFieldsConfig when minDateFromOffset is not set', () => {
    useOtherSettings.mockReturnValueOnce({
      payments: {
        transactionFilters: {
          customDateRange: {
            minDateFromOffset: undefined
          }
        }
      }
    });

    const { result } = renderHook(() =>
      useTransactionsFilter({
        amountFilterOptions: [],
        type: 'deposit'
      })
    );

    const { getFieldsConfig } = result.current;

    getFieldsConfig();

    expect(getFilterFieldsConfig).toHaveBeenCalledWith(
      expect.objectContaining({ maxMinDate: undefined })
    );
  });
});
