import { renderHook } from '@testing-library/react';
import { STORE_PROPS } from '../../constants';
import { usePaymentsStore } from '../../store';
import { useGetPaymentSystemsByType } from './index';

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn()
}));

describe('useGetPaymentSystemsByType', () => {
  const mockPaymentServices = {
    1: { id: 1, name: 'Service A' },
    2: { id: 2, name: 'Service B' }
  };

  it('returns mapped payment systems when data is available', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_SERVICES]: {
        card: { ids: [1, 2], data: mockPaymentServices }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'card'
    });

    const { result } = renderHook(() => useGetPaymentSystemsByType());

    expect(result.current).toEqual([
      { id: 1, name: 'Service A' },
      { id: 2, name: 'Service B' }
    ]);
  });

  it('returns an empty array when no data is available', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_SERVICES]: {},
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'card'
    });

    const { result } = renderHook(() => useGetPaymentSystemsByType());

    expect(result.current).toEqual([]);
  });

  it('returns an empty array when active payment type is missing', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_SERVICES]: {
        card: { ids: [1, 2], data: mockPaymentServices }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: undefined
    });

    const { result } = renderHook(() => useGetPaymentSystemsByType());

    expect(result.current).toEqual([]);
  });
});
