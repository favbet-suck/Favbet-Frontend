import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { useMicrotransactionStatusHandler } from '../useMicrotransactionStatusHandler';
import { useTransactionStatusHandler } from '../useTransactionStatusHandler';
import { useTransactionUpdatedEvent } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/socket', () => ({
  socketSubscribe: jest.fn(),
  socketUnsubscribe: jest.fn()
}));

jest.mock('../useTransactionStatusHandler');
jest.mock('../useMicrotransactionStatusHandler');

describe('useTransactionUpdatedEvent', () => {
  const mockTransactionStatusHandler = jest.fn();
  const mockMicrotransactionStatusHandler = jest.fn();

  beforeEach(() => {
    (useTransactionStatusHandler as jest.Mock).mockReturnValue({
      transactionStatusHandler: mockTransactionStatusHandler
    });

    (useMicrotransactionStatusHandler as jest.Mock).mockReturnValue({
      microtransactionStatusHandler: mockMicrotransactionStatusHandler
    });
  });

  it('should subscribe to transaction updates when transaction notifications are enabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: true },
        microtransactionNotifications: { enabled: false }
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    expect(socketSubscribe).toHaveBeenCalledWith({
      name: 'transaction_updated',
      types: ['transaction_updated'],
      callback: expect.any(Function)
    });
  });

  it('should subscribe to transaction updates when microtransaction notifications are enabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: false },
        microtransactionNotifications: { enabled: true }
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    expect(socketSubscribe).toHaveBeenCalledWith({
      name: 'transaction_updated',
      types: ['transaction_updated'],
      callback: expect.any(Function)
    });
  });

  it('should subscribe to transaction updates when both notifications are enabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: true },
        microtransactionNotifications: { enabled: true }
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    expect(socketSubscribe).toHaveBeenCalledWith({
      name: 'transaction_updated',
      types: ['transaction_updated'],
      callback: expect.any(Function)
    });
  });

  it('should not subscribe to transaction updates when both notifications are disabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: false },
        microtransactionNotifications: { enabled: false }
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    expect(socketSubscribe).not.toHaveBeenCalled();
  });

  it('should not subscribe when payments settings are undefined', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: undefined,
        microtransactionNotifications: undefined
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    expect(socketSubscribe).not.toHaveBeenCalled();
  });

  it('should call transactionStatusHandler when transaction notifications are enabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: true },
        microtransactionNotifications: { enabled: false }
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    const subscribeCall = (socketSubscribe as jest.Mock).mock.calls[0][0];
    const { callback } = subscribeCall;

    const mockResponse = { data: { status: 'completed' } };
    callback(mockResponse);

    expect(mockMicrotransactionStatusHandler).not.toHaveBeenCalled();
  });

  it('should call microtransactionStatusHandler when microtransaction notifications are enabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: false },
        microtransactionNotifications: { enabled: true }
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    const subscribeCall = (socketSubscribe as jest.Mock).mock.calls[0][0];
    const { callback } = subscribeCall;

    const mockResponse = { data: { status: 'completed' } };
    callback(mockResponse);

    expect(mockMicrotransactionStatusHandler).toHaveBeenCalledWith(
      mockResponse
    );
  });

  it('should call both handlers when both notifications are enabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: true },
        microtransactionNotifications: { enabled: true }
      }
    });

    renderHook(() => useTransactionUpdatedEvent());

    const subscribeCall = (socketSubscribe as jest.Mock).mock.calls[0][0];
    const { callback } = subscribeCall;

    const mockResponse = { data: { status: 'completed' } };
    callback(mockResponse);

    expect(mockTransactionStatusHandler).toHaveBeenCalledWith(mockResponse);
    expect(mockMicrotransactionStatusHandler).toHaveBeenCalledWith(
      mockResponse
    );
  });

  it('should unsubscribe from transaction updates on unmount', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: true },
        microtransactionNotifications: { enabled: false }
      }
    });

    const { unmount } = renderHook(() => useTransactionUpdatedEvent());

    unmount();

    expect(socketUnsubscribe).toHaveBeenCalledWith('transaction_updated');
  });

  it('should unsubscribe even when notifications are disabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        transactionNotifications: { enabled: false },
        microtransactionNotifications: { enabled: false }
      }
    });

    const { unmount } = renderHook(() => useTransactionUpdatedEvent());

    unmount();

    expect(socketUnsubscribe).toHaveBeenCalledWith('transaction_updated');
  });
});
