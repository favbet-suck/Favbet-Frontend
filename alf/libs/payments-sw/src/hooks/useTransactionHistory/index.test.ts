import { renderHook, waitFor } from '@testing-library/react';
import { DateTime } from 'luxon';
import {
  getDepositHistory as getDepositHistoryMethod,
  getWithdrawHistory as getWithdrawHistoryMethod
} from '../../api/history';
import { useTransactionHistory } from './index';

const getDepositHistory = getDepositHistoryMethod as jest.Mock;
const getWithdrawHistory = getWithdrawHistoryMethod as jest.Mock;

jest.mock('../../api/history', () => ({
  getDepositHistory: jest.fn(),
  getWithdrawHistory: jest.fn()
}));

let mockErrorNotification: jest.Mock;
jest.mock('@namespace/notifications', () => {
  mockErrorNotification = jest.fn();
  return {
    useNotifications: jest.fn().mockReturnValue({
      errorNotification: mockErrorNotification
    })
  };
});

describe('useTransactionHistory', () => {
  const filter = {
    status: 'all',
    dateOptionId: '2',
    startDate: DateTime.fromISO('2025-02-23'),
    endDate: DateTime.fromISO('2025-02-25'),
    wallet: 'all',
    amount: 'all'
  };
  const type = 'deposit';
  const mockDepositResponse = { data: [], page: 1, totalPages: 1 };

  it('should call getDepositHistory when type is deposit', async () => {
    getDepositHistory.mockResolvedValue(mockDepositResponse);

    const { result } = renderHook(() => useTransactionHistory(filter, type));

    result.current.setAppliedFilterData(filter);

    await waitFor(() => {
      expect(getDepositHistory).toHaveBeenCalledWith({ page: 1, ...filter });
      expect(result.current.data).toEqual(mockDepositResponse.data);
      expect(result.current.isFetching).toBeFalsy();
    });
  });

  it('should call getWithdrawHistory when type is withdraw', async () => {
    const mockResponse = { data: [], page: 1, totalPages: 1 };
    getWithdrawHistory.mockResolvedValue(mockResponse);

    const { result } = renderHook(() =>
      useTransactionHistory(filter, 'withdraw')
    );

    result.current.setAppliedFilterData(filter);

    await waitFor(() => {
      expect(getWithdrawHistory).toHaveBeenCalledWith({ page: 1, ...filter });
    });
  });

  it('should handle error when API call fails', async () => {
    const mockError = { errorCode: 500 };
    getDepositHistory.mockRejectedValue(mockError);

    const { result } = renderHook(() => useTransactionHistory(filter, type));

    result.current.setAppliedFilterData(filter);

    await waitFor(() => {
      expect(mockErrorNotification).toHaveBeenCalledTimes(1);
    });
  });

  it('should not modify dates in filter in any way', async () => {
    const { result } = renderHook(() => useTransactionHistory(filter, type));
    getDepositHistory.mockResolvedValue(mockDepositResponse);

    result.current.setAppliedFilterData(filter);

    await waitFor(() => {
      const { startDate, endDate } = getDepositHistory.mock.lastCall[0];

      expect(startDate).toEqual(filter.startDate);
      expect(endDate).toEqual(filter.endDate);
    });
  });

  it('should return dates as DateTime objects', async () => {
    const { result } = renderHook(() => useTransactionHistory(filter, type));
    getDepositHistory.mockResolvedValue(mockDepositResponse);

    result.current.setAppliedFilterData(filter);

    await waitFor(() => {
      const { startDate, endDate } = getDepositHistory.mock.lastCall[0];

      expect(startDate).toBeInstanceOf(DateTime);
      expect(endDate).toBeInstanceOf(DateTime);
    });
  });

  it('should not call requestHistory when appliedFilterData is null', async () => {
    renderHook(() => useTransactionHistory(filter, type));

    await waitFor(() => {
      expect(getDepositHistory).not.toHaveBeenCalled();
    });
  });
});
