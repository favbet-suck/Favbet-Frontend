import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  APPLE_PAY_SCRIPT_INJECTION_STATUSES,
  usePaymentsStore
} from '../../store';
import { useApplePay } from './index';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../../store', () => ({
  APPLE_PAY_SCRIPT_INJECTION_STATUSES: {
    IDLE: 'idle',
    INJECTING: 'injecting',
    INJECTED: 'injected',
    FAILED: 'failed'
  },
  usePaymentsStore: jest.fn(),
  STORE_PROPS: {
    APPLE_PAY_SCRIPT_INJECTION_STATUS: 'applePayScriptInjectionStatus'
  }
}));

describe('useApplePay', () => {
  afterEach(() => {
    delete window.ApplePaySession;
  });

  it('should require script injection when non-mobile, QR enabled, and no ApplePaySession', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: false
    });
    (useOtherSettings as unknown as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE
    );

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayScriptInjectionRequired).toEqual(true);
  });

  it('should not require script injection on mobile even if QR enabled and no ApplePaySession', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: true
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE
    );

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayScriptInjectionRequired).toEqual(false);
  });

  it('should not require script injection when QR disabled', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: false
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: false }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE
    );

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayScriptInjectionRequired).toEqual(false);
  });

  it('should mark availability via external script when injected, session exists, and non-mobile', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: false
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED
    );
    window.ApplePaySession = jest.fn();

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayAvailableViaExternalScript).toEqual(true);
  });

  it('should not mark availability via external script on mobile even if injected and session exists', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: true
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED
    );
    window.ApplePaySession = jest.fn();

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayAvailableViaExternalScript).toEqual(false);
  });

  it('should mark availability via native API when session exists and status is not injected', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: false
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE
    );
    window.ApplePaySession = jest.fn();

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayAvailableViaNativeAPI).toEqual(true);
  });

  it('should not mark availability via native API when status is injected', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: false
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED
    );
    window.ApplePaySession = jest.fn();

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayAvailableViaNativeAPI).toEqual(false);
  });

  it('should not mark availability via external script when session does not exist', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: false
    });
    (useOtherSettings as unknown as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED
    );

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayAvailableViaExternalScript).toEqual(false);
  });

  it('should not mark availability via native API when session does not exist', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobileDevice: false
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isApplePayQRCodeEnabled: true }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE
    );

    const { result } = renderHook(() => useApplePay());

    expect(result.current.isApplePayAvailableViaNativeAPI).toEqual(false);
  });
});
