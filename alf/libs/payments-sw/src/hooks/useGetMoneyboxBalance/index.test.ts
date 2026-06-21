import { act, renderHook } from '@testing-library/react';
import { paymentsActions } from '../../store';
import { useGetMoneyboxBalance } from './index';

jest.mock('../../store', () => ({
  paymentsActions: {
    GET_MONEYBOX_BALANCE: jest.fn()
  }
}));

describe('useGetMoneyboxBalance', () => {
  test('should call GET_MONEYBOX_BALANCE when getMoneyboxBalance is invoked', () => {
    const { result } = renderHook(() => useGetMoneyboxBalance());

    act(() => {
      result.current.getMoneyboxBalance();
    });

    expect(paymentsActions.GET_MONEYBOX_BALANCE).toHaveBeenCalled();
  });
});
