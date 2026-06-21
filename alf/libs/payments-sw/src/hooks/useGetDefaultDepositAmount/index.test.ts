import { renderHook } from '@testing-library/react';
import { FE_TEST_OPTIONS_VARIANTS, useFETest } from '@namespace/ab-test';
import { useIsCurrencyUahAndNotVipUser } from '../useIsCurrencyUahAndNotVipUser';
import { useGetDefaultDepositAmount } from './index';

jest.mock('@namespace/ab-test', () => ({
  ...jest.requireActual('@namespace/ab-test'),
  useFETest: jest.fn()
}));

jest.mock('../useIsCurrencyUahAndNotVipUser', () => ({
  useIsCurrencyUahAndNotVipUser: jest.fn()
}));

describe('useGetDefaultDepositAmount', () => {
  const defaultAmount = '1000';

  it('should return 500 when isCurrencyUahAndNotVipUser is true and variant is VARIANT_B', () => {
    useFETest.mockReturnValue(FE_TEST_OPTIONS_VARIANTS.VARIANT_B);
    (useIsCurrencyUahAndNotVipUser as jest.Mock).mockReturnValue(true);

    const { result } = renderHook(() =>
      useGetDefaultDepositAmount(defaultAmount)
    );

    expect(result.current).toEqual('500');
  });

  it('should return default amount when isCurrencyUahAndNotVipUser is false', () => {
    useFETest.mockReturnValue(FE_TEST_OPTIONS_VARIANTS.VARIANT_B);
    (useIsCurrencyUahAndNotVipUser as jest.Mock).mockReturnValue(false);

    const { result } = renderHook(() =>
      useGetDefaultDepositAmount(defaultAmount)
    );

    expect(result.current).toEqual(defaultAmount);
  });

  it('should return default amount when variant is not VARIANT_B', () => {
    useFETest.mockReturnValue(FE_TEST_OPTIONS_VARIANTS.VARIANT_A);
    (useIsCurrencyUahAndNotVipUser as jest.Mock).mockReturnValue(true);

    const { result } = renderHook(() =>
      useGetDefaultDepositAmount(defaultAmount)
    );

    expect(result.current).toEqual(defaultAmount);
  });

  it('should return default amount when isCurrencyUahAndNotVipUser is false and variant is not VARIANT_B', () => {
    useFETest.mockReturnValue(FE_TEST_OPTIONS_VARIANTS.VARIANT_A);
    (useIsCurrencyUahAndNotVipUser as jest.Mock).mockReturnValue(false);

    const { result } = renderHook(() =>
      useGetDefaultDepositAmount(defaultAmount)
    );

    expect(result.current).toEqual(defaultAmount);
  });
});
