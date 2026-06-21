import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  APPLE_PAY_SCRIPT_INJECTION_STATUSES,
  STORE_PROPS,
  usePaymentsStore
} from '../../store';

const { APPLE_PAY_SCRIPT_INJECTION_STATUS } = STORE_PROPS;

export const useApplePay = () => {
  const { isMobileDevice } = useDeviceStore();
  const { payments } = useOtherSettings();
  const { isApplePayQRCodeEnabled } = payments ?? {};

  const applePayScriptInjectionStatus = usePaymentsStore(
    APPLE_PAY_SCRIPT_INJECTION_STATUS
  );

  const isApplePayQRCodeAllowed = useMemo(
    () => !isMobileDevice && isApplePayQRCodeEnabled,
    [isApplePayQRCodeEnabled, isMobileDevice]
  );

  const isApplePayScriptInjectionRequired = useMemo(
    () => isApplePayQRCodeAllowed && !window?.ApplePaySession,
    [isApplePayQRCodeAllowed]
  );

  const isApplePaySessionExists = Boolean(window?.ApplePaySession);

  const isApplePayAvailableViaExternalScript = useMemo(
    () =>
      applePayScriptInjectionStatus ===
        APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED &&
      isApplePaySessionExists &&
      !isMobileDevice,
    [applePayScriptInjectionStatus, isApplePaySessionExists, isMobileDevice]
  );

  const isApplePayAvailableViaNativeAPI = useMemo(
    () =>
      isApplePaySessionExists &&
      applePayScriptInjectionStatus !==
        APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED,
    [applePayScriptInjectionStatus, isApplePaySessionExists]
  );

  return {
    isApplePayAvailableViaNativeAPI,
    isApplePayAvailableViaExternalScript,
    isApplePayScriptInjectionRequired
  };
};
