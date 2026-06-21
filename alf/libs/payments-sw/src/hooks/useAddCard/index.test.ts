import { act, renderHook } from '@testing-library/react';
import { logAction } from '@namespace/analytics';
import { useNotifications } from '@namespace/notifications';
import { saveBankCard } from '../../api/bankCard';
import { usePaymentsStore } from '../../store';
import { ApiError } from '../../types/apiError';
import { getExtPaySysErrorMsg } from '../../utils';
import { useAddCard } from './index';

jest.mock('../../api/bankCard');

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  LOG_ACTIONS: {
    PANKEEPER_ADD_CARD_SUCCESS: 'PANKEEPER_ADD_CARD_SUCCESS',
    PANKEEPER_ADD_CARD_FAILED: 'PANKEEPER_ADD_CARD_FAILED'
  }
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn(),
  STORE_PROPS: {
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
  }
}));

jest.mock('../../utils', () => ({
  getExtPaySysErrorMsg: jest.fn()
}));

describe('useAddCard', () => {
  const mockErrorNotification = jest.fn();

  beforeEach(() => {
    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue('mockServiceId');
  });

  it('should call saveBankCard with correct parameters', async () => {
    const mockCard = {
      cardNumber: '1234 5678 9123 4567',
      expiryDate: '12/23',
      description: 'Test card',
      cardHolderName: 'Test CardHolderName'
    };
    const expected = {
      card_number: '1234567891234567',
      service_id: 'mockServiceId',
      exp_month: '12',
      exp_year: '2023',
      description: 'Test card',
      card_holder_name: 'Test CardHolderName'
    };

    (saveBankCard as jest.Mock).mockResolvedValue({ status: 'success' });

    const { result } = renderHook(() => useAddCard());

    await act(async () => {
      await result.current.addCard(mockCard);
    });

    expect(saveBankCard).toHaveBeenCalledWith(expected);
  });

  it('should return result from saveBankCard', async () => {
    const mockCard = {
      cardNumber: '1234 5678 9123 4567',
      expiryDate: '12/23',
      description: 'Test card',
      cardHolderName: 'Test CardHolderName'
    };
    const mockResponse = { status: 'success' };
    (saveBankCard as jest.Mock).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useAddCard());

    let response;
    await act(async () => {
      response = await result.current.addCard(mockCard);
    });

    expect(response).toEqual(mockResponse);
  });

  it('should log success action when card is added successfully', async () => {
    const mockCard = {
      cardNumber: '1234 5678 9123 4567',
      expiryDate: '12/23',
      description: 'Test card',
      cardHolderName: 'Test CardHolderName'
    };
    (saveBankCard as jest.Mock).mockResolvedValue({ status: 'success' });

    const { result } = renderHook(() => useAddCard());

    await act(async () => {
      await result.current.addCard(mockCard);
    });

    expect(logAction).toHaveBeenCalledWith('PANKEEPER_ADD_CARD_SUCCESS');
  });

  it('should call getExtPaySysErrorMsg with correct errorCode on failure', async () => {
    const mockCard = {
      cardNumber: '1234 5678 9123 4567',
      expiryDate: '12/23',
      description: 'Test card',
      cardHolderName: 'Test CardHolderName'
    };
    const mockError = { errorCode: '1234' } as ApiError;
    (saveBankCard as jest.Mock).mockRejectedValue(mockError);

    const { result } = renderHook(() => useAddCard());

    await expect(result.current.addCard(mockCard)).rejects.toThrow();

    expect(getExtPaySysErrorMsg).toHaveBeenCalledWith('1234');
  });

  it('should call errorNotification with error message on failure', async () => {
    const mockCard = {
      cardNumber: '1234 5678 9123 4567',
      expiryDate: '12/23',
      description: 'Test card',
      cardHolderName: 'Test CardHolderName'
    };
    const mockError = { errorCode: '1234' } as ApiError;
    (saveBankCard as jest.Mock).mockRejectedValue(mockError);
    (getExtPaySysErrorMsg as jest.Mock).mockReturnValue('error_message');

    const { result } = renderHook(() => useAddCard());

    await expect(result.current.addCard(mockCard)).rejects.toThrow();

    expect(mockErrorNotification).toHaveBeenCalledWith('error_message');
  });

  it('should log failure action when card addition fails', async () => {
    const mockCard = {
      cardNumber: '1234 5678 9123 4567',
      expiryDate: '12/23',
      description: 'Test card',
      cardHolderName: 'Test CardHolderName'
    };
    const mockError = { errorCode: '1234' } as ApiError;
    (saveBankCard as jest.Mock).mockRejectedValue(mockError);
    (getExtPaySysErrorMsg as jest.Mock).mockReturnValue('error_message');

    const { result } = renderHook(() => useAddCard());

    await expect(result.current.addCard(mockCard)).rejects.toThrow();

    expect(logAction).toHaveBeenCalledWith('PANKEEPER_ADD_CARD_FAILED', {
      error: 'error_message'
    });
  });
});
