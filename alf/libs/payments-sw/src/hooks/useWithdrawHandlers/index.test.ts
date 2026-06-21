import { act, renderHook } from '@testing-library/react';
import { useNotifications } from '@namespace/notifications';
import { formatErrorMessage } from '../../utils';
import { useWithdrawHandlers } from './index';

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../../utils', () => ({
  formatErrorMessage: jest.fn()
}));

describe('useWithdrawHandlers', () => {
  const mockSuccessNotification = jest.fn();
  const mockErrorNotification = jest.fn();
  const mockFormatErrorMessage = 'Mock error message';

  beforeEach(() => {
    (useNotifications as jest.Mock).mockReturnValue({
      successNotification: mockSuccessNotification,
      errorNotification: mockErrorNotification
    });
    (formatErrorMessage as jest.Mock).mockReturnValue(mockFormatErrorMessage);
  });

  it('should call successNotification with correct message when showMsg is true', async () => {
    const resetAmountMock = jest.fn();

    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.handleSuccess({
        showMsg: true,
        resetAmount: resetAmountMock
      });
    });

    expect(mockSuccessNotification).toHaveBeenCalledWith(
      'balance.withdraw.successMessage'
    );
  });

  it('should call resetAmount when success is handled', async () => {
    const resetAmountMock = jest.fn();

    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.handleSuccess({
        showMsg: true,
        resetAmount: resetAmountMock
      });
    });

    expect(resetAmountMock).toHaveBeenCalled();
  });

  it('should not show success message when showMsg is false', async () => {
    const resetAmountMock = jest.fn();

    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.handleSuccess({
        showMsg: false,
        resetAmount: resetAmountMock
      });
    });

    expect(mockSuccessNotification).not.toHaveBeenCalled();
  });

  it('should call resetAmount when success is handled with showMsg false', async () => {
    const resetAmountMock = jest.fn();

    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.handleSuccess({
        showMsg: false,
        resetAmount: resetAmountMock
      });
    });

    expect(resetAmountMock).toHaveBeenCalled();
  });

  it('should call errorNotification with correct error message', () => {
    const { result } = renderHook(() => useWithdrawHandlers());

    const errorCode = 'ERROR_CODE';
    act(() => {
      result.current.handleError(errorCode);
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(mockFormatErrorMessage);
  });

  it('should call formatErrorMessage with correct errorCode', () => {
    const { result } = renderHook(() => useWithdrawHandlers());

    const errorCode = 'ERROR_CODE';
    act(() => {
      result.current.handleError(errorCode);
    });

    expect(formatErrorMessage).toHaveBeenCalledWith(errorCode);
  });
});
