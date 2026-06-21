import { useEffect } from 'react';
import { PAYMENT_SERVICE_IDS } from '../../constants';
import {
  APPLE_PAY_SCRIPT_INJECTION_STATUSES,
  paymentsActions,
  STORE_PROPS,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '../../store';
import { PaymentMethodId } from '../../types/paymentMethodId';
import { useApplePay } from '../useApplePay';
import { useGetPaymentMethodsByType } from '../useGetPaymentMethodsByType';
import { usePaymentMode } from '../usePaymentMode';

export const APPLE_PAY_SCRIPT_ID = 'apple-pay-sdk';
const SCRIPT_SRC =
  'https://applepay.cdn-apple.com/jsapi/1.latest/apple-pay-sdk.js';

export const applePayPaymentMethodIds: PaymentMethodId[] = [
  'deposit-apple-pay'
];

const { SET_APPLE_PAY_SCRIPT_INJECTION_STATUS } = paymentsActions;
const { IS_PAYMENT_SERVICES_LOADED, IS_PAYMENT_METHODS_LOADED } = STORE_PROPS;

export const useInjectApplePayScript = () => {
  const { isPaymentServicesLoaded, isPaymentMethodsLoaded } = usePaymentsStore([
    IS_PAYMENT_SERVICES_LOADED,
    IS_PAYMENT_METHODS_LOADED
  ]);
  const paymentsServices = useGetPaymentSystemsByType();
  const paymentMethods = useGetPaymentMethodsByType();

  const { isApplePayScriptInjectionRequired } = useApplePay();
  const { isPaymentMethodMode, isPaymentServiceMode } = usePaymentMode();

  useEffect(() => {
    if (!isApplePayScriptInjectionRequired) {
      return;
    }

    if (isPaymentMethodMode) {
      // The deposit-apple-pay does not have a native Apple Pay method to display a QR code.
      return;
    }

    if (isPaymentServiceMode) {
      if (!isPaymentServicesLoaded || !paymentsServices.length) {
        return;
      }

      const isApplePayDirectExists = paymentsServices.some((service) =>
        PAYMENT_SERVICE_IDS.APPLE_PAY_DIRECT.includes(service.serviceId)
      );

      if (!isApplePayDirectExists) {
        return;
      }
    }

    const isAlreadyInjected = document.getElementById(APPLE_PAY_SCRIPT_ID);

    if (isAlreadyInjected) {
      return;
    }

    SET_APPLE_PAY_SCRIPT_INJECTION_STATUS(
      APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTING
    );

    const script = document.createElement('script');
    script.id = APPLE_PAY_SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.defer = true;

    script.onerror = () => {
      SET_APPLE_PAY_SCRIPT_INJECTION_STATUS(
        APPLE_PAY_SCRIPT_INJECTION_STATUSES.FAILED
      );
    };

    script.onload = () => {
      SET_APPLE_PAY_SCRIPT_INJECTION_STATUS(
        APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED
      );
    };

    document.body.appendChild(script);
  }, [
    paymentsServices,
    paymentMethods,
    isPaymentServicesLoaded,
    isPaymentMethodsLoaded,
    isPaymentMethodMode,
    isPaymentServiceMode,
    isApplePayScriptInjectionRequired
  ]);
};
