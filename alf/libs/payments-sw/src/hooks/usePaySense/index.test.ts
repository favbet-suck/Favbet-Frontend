import { act, renderHook } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import { useGetCurrencySymbol } from '@namespace/common';
import { useGetPaymentService, usePaymentsStore } from '../../store';
import { useGetDefaultDepositAmount } from '../useGetDefaultDepositAmount';
import { usePaymentMessages } from '../usePaymentMessages';
import { usePaySense } from './index';
import { usePaySenseModal } from './usePaySenseModal';

jest.mock('../../store', () => ({
  STORE_PROPS: {
    RECOMMENDED_DEPOSIT_AMOUNT: 'RECOMMENDED_DEPOSIT_AMOUNT',
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
  },
  usePaymentsStore: jest.fn(),
  useGetPaymentService: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn()
}));

jest.mock('../useGetDefaultDepositAmount', () => ({
  useGetDefaultDepositAmount: jest.fn()
}));

jest.mock('../usePaymentMessages', () => ({
  usePaymentMessages: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { DEPOSIT_SUBMIT: 'DEPOSIT_SUBMIT' },
  useLogAmplitude: jest.fn()
}));

jest.mock('./usePaySenseModal', () => ({
  usePaySenseModal: jest.fn()
}));

describe('usePaySense', () => {
  const mockRecommendedDepositAmount = '100';
  const mockActiveServiceId = 10428;
  const mockPreset = ['100', '200', '300'];
  const mockCurrency = 'USD';
  const mockLimits = { min: 10, max: 1000 };
  const mockLastDepositAmount = '20';
  const mockHasBonus = true;
  const mockIsNodePayments = true;
  const mockCurrencySymbol = '$';
  const mockDefaultDepositAmount = '20';
  const mockPaymentServiceMessage = 'Test payment service message';
  const mockDepositAmount = '123';
  const mockRedirectUrl = 'https://redirect.com';
  const mockQrCodeImage = 'imgdata';

  const mockOnDeposit = jest.fn();
  const mockShowModal = jest.fn();
  const mockHideModal = jest.fn();
  const mockLogAmplitude = jest.fn();

  beforeEach(() => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      recommendedDepositAmount: mockRecommendedDepositAmount,
      activeServiceId: mockActiveServiceId
    });

    (useGetPaymentService as jest.Mock).mockReturnValue({
      preset: mockPreset,
      currency: mockCurrency,
      limits: mockLimits,
      lastDepositAmount: mockLastDepositAmount,
      hasBonus: mockHasBonus,
      isNodePayments: mockIsNodePayments
    });

    (useGetCurrencySymbol as jest.Mock).mockReturnValue(
      () => mockCurrencySymbol
    );
    (useGetDefaultDepositAmount as jest.Mock).mockReturnValue(
      mockDefaultDepositAmount
    );
    (usePaymentMessages as jest.Mock).mockReturnValue({
      paymentServiceMessages: [{ depositMessage: mockPaymentServiceMessage }]
    });
    (useLogAmplitude as jest.Mock).mockReturnValue(mockLogAmplitude);
    (usePaySenseModal as jest.Mock).mockReturnValue({
      isModalOpen: false,
      showModal: mockShowModal,
      hideModal: mockHideModal
    });
  });

  it('should return correct currencySymbol', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.currencySymbol).toEqual(mockCurrencySymbol);
  });

  it('should return correct defaultValues', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.defaultValues).toEqual({
      amount: mockRecommendedDepositAmount
    });
  });

  it('should return correct hasBonus', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.hasBonus).toEqual(mockHasBonus);
  });

  it('should return correct isModalOpen', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.isModalOpen).toEqual(false);
  });

  it('should return correct maxDeposit', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.maxDeposit).toEqual(mockLimits.max);
  });

  it('should return correct minDeposit', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.minDeposit).toEqual(mockLimits.min);
  });

  it('should return correct paymentServiceMessage', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.paymentServiceMessage).toEqual(
      mockPaymentServiceMessage
    );
  });

  it('should return correct preset', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.preset).toEqual(mockPreset);
  });

  it('should return correct default qrCodeImage value', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.qrCodeImage).toEqual('');
  });

  it('should return correct default redirectUrl value', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    expect(result.current.redirectUrl).toEqual('');
  });

  it('should call onDeposit on submit', async () => {
    const depositResult = {
      data: {
        redirectUrl: mockRedirectUrl,
        formElements: { qrCodeImage: mockQrCodeImage }
      }
    };
    mockOnDeposit.mockResolvedValue(depositResult);

    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    await act(async () => {
      await result.current.onSubmit({
        amount: mockDepositAmount
      });
    });

    expect(mockOnDeposit).toHaveBeenCalledWith(
      {
        amount: mockDepositAmount,
        isNodePayments: mockIsNodePayments,
        serviceId: mockActiveServiceId,
        version: 'v2'
      },
      undefined,
      false
    );
  });

  it('should update redirectUrl and qrCodeImage on successful submit', async () => {
    const depositResult = {
      data: {
        redirectUrl: mockRedirectUrl,
        formElements: { qrCodeImage: mockQrCodeImage }
      }
    };
    mockOnDeposit.mockResolvedValue(depositResult);

    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    await act(async () => {
      await result.current.onSubmit({ amount: mockDepositAmount });
    });

    expect(result.current.redirectUrl).toEqual(mockRedirectUrl);
  });

  it('should log amplitude event on successful submit', async () => {
    const depositResult = {
      data: {
        redirectUrl: mockRedirectUrl,
        formElements: { qrCodeImage: mockQrCodeImage }
      }
    };
    mockOnDeposit.mockResolvedValue(depositResult);

    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    await act(async () => {
      await result.current.onSubmit({ amount: mockDepositAmount });
    });

    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: 'DEPOSIT_SUBMIT',
      attributes: {
        deposit_amount: Number(mockDepositAmount),
        service_id: mockActiveServiceId
      }
    });
  });

  it('should not update redirectUrl if depositResult is falsy', async () => {
    mockOnDeposit.mockResolvedValue(null);

    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    await act(async () => {
      await result.current.onSubmit({ amount: mockDepositAmount });
    });

    expect(result.current.redirectUrl).toEqual('');
  });

  it('should not update qrCodeImage if depositResult is null', async () => {
    mockOnDeposit.mockResolvedValue(null);

    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    await act(async () => {
      await result.current.onSubmit({ amount: mockDepositAmount });
    });

    expect(result.current.qrCodeImage).toEqual('');
  });

  it('should not show modal if depositResult is null', async () => {
    mockOnDeposit.mockResolvedValue(null);

    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    await act(async () => {
      await result.current.onSubmit({ amount: mockDepositAmount });
    });

    expect(mockShowModal).not.toHaveBeenCalled();
  });

  it('should call hideModal', () => {
    const { result } = renderHook(() =>
      usePaySense({ onDeposit: mockOnDeposit })
    );

    result.current.hideModal();

    expect(mockHideModal).toHaveBeenCalled();
  });
});
