import { act, renderHook, waitFor } from '@testing-library/react';
import { useTokens } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  })
}));

let mockErrorNotification: jest.Mock;
jest.mock('@namespace/notifications', () => {
  mockErrorNotification = jest.fn();

  return {
    useNotifications: jest.fn().mockReturnValue({
      errorNotification: mockErrorNotification
    })
  };
});

let mockGetUserTokens: jest.Mock;
let mockAddUserToken: jest.Mock;
let mockUpdateUserToken: jest.Mock;
jest.mock('../../store', () => {
  mockGetUserTokens = jest.fn().mockResolvedValue([]);
  mockAddUserToken = jest.fn().mockResolvedValue({});
  mockUpdateUserToken = jest.fn().mockResolvedValue({});
  return {
    usePaymentsStore: jest.fn().mockReturnValue(10120),
    paymentsActions: {
      GET_USER_TOKENS: mockGetUserTokens,
      ADD_USER_TOKEN: mockAddUserToken,
      UPDATE_USER_TOKEN: mockUpdateUserToken
    },
    STORE_PROPS: {
      ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
    }
  };
});

describe('useTokens', () => {
  it('should call GET_USER_TOKENS on initial load', async () => {
    renderHook(() => useTokens('deposit', 'card'));

    await waitFor(() => {
      expect(mockGetUserTokens).toHaveBeenCalledTimes(1);
    });
  });

  it('should call errorNotification if GET_USER_TOKENS throws an error', async () => {
    const mockError = { errorCode: 1 };
    mockGetUserTokens.mockRejectedValueOnce(mockError);
    renderHook(() => useTokens('deposit', 'card'));

    await waitFor(() => {
      expect(mockErrorNotification).toHaveBeenCalledTimes(1);
    });
  });

  it('the onAddToken should call ADD_USER_TOKEN', async () => {
    const { result } = renderHook(() => useTokens('deposit', 'card'));

    const mockOnSuccessCb = jest.fn();
    const token = 'token123';

    await act(async () => {
      await result.current.onAddToken(token, mockOnSuccessCb);
    });

    await waitFor(() => {
      expect(mockAddUserToken).toHaveBeenCalledWith(
        10120,
        'token123',
        'card',
        'v1'
      );
    });
  });

  it('should call errorNotification if ADD_USER_TOKEN throws an error', async () => {
    const mockError = { errorCode: 1 };
    mockAddUserToken.mockRejectedValueOnce(mockError);
    const mockOnSuccessCb = jest.fn();

    const { result } = renderHook(() => useTokens('deposit'));

    await act(async () => {
      await result.current.onAddToken('token123', mockOnSuccessCb);
    });

    await waitFor(() => {
      expect(mockErrorNotification).toHaveBeenCalledTimes(1);
    });
  });

  it('the onUpdateToken should call UPDATE_USER_TOKEN and return result on success', async () => {
    const { result } = renderHook(() => useTokens('card'));

    const data = {
      paymentToken: 'token123',
      paymentTokenObject: {
        first_name: 'John',
        last_name: 'Doe',
        ifsc_code: '123'
      }
    };

    await result.current.onUpdateToken(data);

    expect(mockUpdateUserToken).toHaveBeenCalledWith(
      10120,
      data.paymentToken,
      data.paymentTokenObject
    );
  });

  it('should call errorNotification if UPDATE_USER_TOKEN throws an error', async () => {
    const mockError = { errorCode: 1 };
    mockUpdateUserToken.mockRejectedValueOnce(mockError);

    const { result } = renderHook(() => useTokens('card'));

    const data = {
      paymentToken: 'token123',
      paymentTokenObject: {
        first_name: 'John',
        last_name: 'Doe',
        ifsc_code: '123'
      }
    };

    await result.current.onUpdateToken(data);

    await waitFor(() => {
      expect(mockErrorNotification).toHaveBeenCalledTimes(1);
    });
  });
});
