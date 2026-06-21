import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { paymentsActions } from '../../store';
import { useGetRecommendedDepositAmount } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../../store', () => ({
  paymentsActions: {
    GET_RECOMMENDED_DEPOSIT_AMOUNT: jest.fn()
  }
}));

describe('useGetRecommendedDepositAmount', () => {
  it('should call GET_RECOMMENDED_DEPOSIT_AMOUNT when hasRecommendedDepositAmount is true', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isRecommendedDepositAmount: true }
    });

    const { result } = renderHook(() => useGetRecommendedDepositAmount());
    result.current.getRecommendedDepositAmount();

    expect(
      paymentsActions.GET_RECOMMENDED_DEPOSIT_AMOUNT
    ).toHaveBeenCalledTimes(1);
  });

  it('should not call GET_RECOMMENDED_DEPOSIT_AMOUNT when isRecommendedDepositAmount is false', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isRecommendedDepositAmount: false }
    });

    const { result } = renderHook(() => useGetRecommendedDepositAmount());
    result.current.getRecommendedDepositAmount();

    expect(
      paymentsActions.GET_RECOMMENDED_DEPOSIT_AMOUNT
    ).not.toHaveBeenCalled();
  });
});
