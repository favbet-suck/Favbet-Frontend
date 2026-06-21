import { renderHook } from '@testing-library/react';
import { useGetPaymentService, usePaymentsStore } from '../../store';
import { useInitialDepositAmount } from './index';

jest.mock('../../store', () => ({
  STORE_PROPS: {},
  useGetPaymentService: jest.fn(() => ({})),
  usePaymentsStore: jest.fn(() => null)
}));

describe('useInitialDepositAmount', () => {
  it('should return recommendedDepositAmount when available', () => {
    const lastDepositAmount = '50';
    const recommendedDepositAmount = '100';
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      recommendedDepositAmount
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({ lastDepositAmount });

    const { result } = renderHook(() => useInitialDepositAmount());

    expect(result.current).toEqual(recommendedDepositAmount);
  });

  it('should return lastDepositAmount when recommendedDepositAmount is not available', () => {
    const lastDepositAmount = '50';
    const recommendedDepositAmount = null;

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      recommendedDepositAmount
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({ lastDepositAmount });

    const { result } = renderHook(() => useInitialDepositAmount());

    expect(result.current).toEqual(lastDepositAmount);
  });

  it('should return an empty string when neither recommendedDepositAmount nor lastDepositAmount are available', () => {
    const recommendedDepositAmount = null;
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      recommendedDepositAmount
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({});

    const expected = '';

    const { result } = renderHook(() => useInitialDepositAmount());

    expect(result.current).toEqual(expected);
  });
});
