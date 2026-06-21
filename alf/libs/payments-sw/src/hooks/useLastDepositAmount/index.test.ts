import { renderHook } from '@testing-library/react';
import { useLastDepositAmount } from './index';

jest.mock('../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({ lastDepositAmount: 100 })
}));

jest.mock('../useGetDefaultDepositAmount', () => ({
  useGetDefaultDepositAmount: jest.fn((amount) => amount)
}));

describe('useLastDepositAmount', () => {
  const INITIAL_DEP_AMOUNT = 100;

  it('should initially set as last deposit amount data provided by api', () => {
    const { result } = renderHook(() => useLastDepositAmount());

    const { lastDepositAmount } = result.current;

    expect(lastDepositAmount).toEqual(INITIAL_DEP_AMOUNT);
  });
});
