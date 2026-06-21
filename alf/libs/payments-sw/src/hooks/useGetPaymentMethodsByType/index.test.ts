import { renderHook } from '@testing-library/react';
import { usePaymentsStore } from '../../store';
import { STORE_PROPS } from '../../store/constants';
import { useGetPaymentMethodsByType } from './index';

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');
  return {
    ...actual,
    usePaymentsStore: jest.fn()
  };
});

describe('useGetPaymentMethodsByType', () => {
  const mockDepositPaymentMethods = {
    'deposit-visa-master': {
      paymentMethodId: 'deposit-visa-master',
      min: 10,
      max: 1000,
      hasBonus: true,
      lastDepositAmount: 100,
      tokenServiceId: 1
    },
    'deposit-crypto': {
      paymentMethodId: 'deposit-crypto',
      min: 5,
      max: 5000,
      hasBonus: false,
      lastDepositAmount: null,
      tokenServiceId: 3
    }
  };

  const mockWithdrawPaymentMethods = {
    'withdrawal-visa-master': {
      paymentMethodId: 'withdrawal-visa-master',
      min: 20,
      max: 2000,
      hasBonus: false,
      lastDepositAmount: null,
      tokenServiceId: 2
    },
    'withdrawal-crypto': {
      paymentMethodId: 'withdrawal-crypto',
      min: 15,
      max: 3000,
      hasBonus: false,
      lastDepositAmount: null,
      tokenServiceId: 4
    }
  };

  it('should return deposit payment methods when activePaymentType is deposit', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master', 'deposit-crypto'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master', 'withdrawal-crypto'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([
      mockDepositPaymentMethods['deposit-visa-master'],
      mockDepositPaymentMethods['deposit-crypto']
    ]);
  });

  it('should return withdraw payment methods when activePaymentType is withdraw', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master', 'deposit-crypto'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master', 'withdrawal-crypto'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'withdraw'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([
      mockWithdrawPaymentMethods['withdrawal-visa-master'],
      mockWithdrawPaymentMethods['withdrawal-crypto']
    ]);
  });

  it('should return empty array when activePaymentType is null', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: null
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when activePaymentType is undefined', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: undefined
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when paymentMethods is null', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: null,
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when paymentMethods is undefined', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: undefined,
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when deposit section is missing', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when withdraw section is missing', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'withdraw'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when activePaymentType is not deposit or withdraw', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'unknown'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when deposit ids array is empty', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: [],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return empty array when withdraw ids array is empty', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: [],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'withdraw'
    });

    const { result } = renderHook(() => useGetPaymentMethodsByType());

    expect(result.current).toEqual([]);
  });

  it('should return the same reference when dependencies do not change', () => {
    const mockStore = jest.fn().mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    (usePaymentsStore as unknown as jest.Mock).mockImplementation(mockStore);

    const { result, rerender } = renderHook(() => useGetPaymentMethodsByType());

    const firstResult = result.current;

    rerender();

    expect(result.current).toBe(firstResult);
  });

  it('should return a different reference when activePaymentType changes', () => {
    const mockStore = jest.fn().mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    (usePaymentsStore as unknown as jest.Mock).mockImplementation(mockStore);

    const { result, rerender } = renderHook(() => useGetPaymentMethodsByType());

    const firstResult = result.current;

    mockStore.mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'withdraw'
    });

    rerender();

    expect(result.current).not.toBe(firstResult);
  });

  it('should return correct withdraw methods when activePaymentType changes to withdraw', () => {
    const mockStore = jest.fn().mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'deposit'
    });

    (usePaymentsStore as unknown as jest.Mock).mockImplementation(mockStore);

    const { result, rerender } = renderHook(() => useGetPaymentMethodsByType());

    mockStore.mockReturnValue({
      [STORE_PROPS.PAYMENT_METHODS]: {
        deposit: {
          ids: ['deposit-visa-master'],
          data: mockDepositPaymentMethods
        },
        withdraw: {
          ids: ['withdrawal-visa-master'],
          data: mockWithdrawPaymentMethods
        }
      },
      [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: 'withdraw'
    });

    rerender();

    expect(result.current).toEqual([
      mockWithdrawPaymentMethods['withdrawal-visa-master']
    ]);
  });
});
