import { renderHook } from '@testing-library/react';
import { PAYMENT_TYPES } from '../../constants';
import { useGetPaymentService, usePaymentsStore } from '../../store';
import { useGetServiceProperties } from './index';

jest.mock('../../store', () => ({
  STORE_PROPS: {},
  useGetPaymentService: jest.fn(),
  usePaymentsStore: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn(() => (value: string) => value)
}));

describe('useGetServiceProperties', () => {
  it('should return correct values for DEPOSIT payment type without limits', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.DEPOSIT
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({
      tax: { amount: 10, type: 'percentage' },
      withdrawal: { tax: {} },
      limits: { min: 50, max: 1000 },
      currency: 'USD'
    });

    const expected = {
      amount: 10,
      type: 'percentage',
      min: 50,
      max: 1000,
      limits: {}
    };

    const { result } = renderHook(() => useGetServiceProperties());

    expect(result.current).toEqual(expected);
  });

  it('should return correct values for non-DEPOSIT payment type without limits', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({
      tax: { amount: 10, type: 'percentage' },
      withdrawal: { tax: { amount: 5 } },
      limits: { min: 50, max: 1000 },
      currency: 'USD'
    });

    const expected = {
      amount: 5,
      type: '',
      min: 50,
      max: 1000,
      limits: {}
    };

    const { result } = renderHook(() => useGetServiceProperties());

    expect(result.current).toEqual(expected);
  });

  it('should return correct values for DEPOSIT payment type with limits', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.DEPOSIT
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({
      tax: { amount: 10, type: 'percentage' },
      withdrawal: { tax: {} },
      limits: { min: 50, max: 1000 },
      currency: 'USD'
    });

    const expected = {
      amount: 10,
      type: 'percentage',
      min: 50,
      max: 1000,
      limits: { min: '50 USD', max: '1000 USD' }
    };

    const { result } = renderHook(() => useGetServiceProperties(true));

    expect(result.current).toEqual(expected);
  });

  it('should return correct values for non-DEPOSIT payment type with limits', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({
      tax: { amount: 10, type: 'percentage' },
      withdrawal: { tax: { amount: 5 } },
      limits: { min: 50, max: 1000 },
      currency: 'USD'
    });

    const expected = {
      amount: 5,
      type: '',
      min: 50,
      max: 1000,
      limits: { min: '50 USD', max: '1000 USD' }
    };

    const { result } = renderHook(() => useGetServiceProperties(true));

    expect(result.current).toEqual(expected);
  });

  it('should handle missing tax and limits gracefully', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    (useGetPaymentService as jest.Mock).mockReturnValue({
      tax: undefined,
      withdrawal: undefined,
      limits: undefined,
      currency: 'USD'
    });

    const expected = {
      amount: undefined,
      type: '',
      min: undefined,
      max: undefined,
      limits: { min: undefined, max: undefined }
    };

    const { result } = renderHook(() => useGetServiceProperties(true));

    expect(result.current).toEqual(expected);
  });
});
