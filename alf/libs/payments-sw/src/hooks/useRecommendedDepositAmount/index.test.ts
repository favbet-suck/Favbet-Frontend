import { renderHook } from '@testing-library/react';
import { useGetRecommendedDepositAmount } from '../useGetRecommendedDepositAmount';
import { useRecommendedDepositAmount } from './index';

jest.mock('@namespace/ab-test', () => ({
  useABSegments: jest
    .fn()
    .mockReturnValue({ includedVariant: 'recommended-deposit-poc-test' })
}));

jest.mock('../useGetRecommendedDepositAmount', () => ({
  useGetRecommendedDepositAmount: jest.fn()
}));

describe('useRecommendedDepositAmount', () => {
  it('calls getRecommendedDepositAmount on mount', () => {
    const getRecommendedDepositAmountMock = jest.fn();

    (useGetRecommendedDepositAmount as jest.Mock).mockReturnValue({
      getRecommendedDepositAmount: getRecommendedDepositAmountMock
    });

    renderHook(() => useRecommendedDepositAmount());

    expect(getRecommendedDepositAmountMock).toHaveBeenCalledTimes(1);
  });
});
