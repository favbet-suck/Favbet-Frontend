import { PAYMENT_SERVICE_IDS } from '../../constants';
import { applePayPaymentMethodIds } from '../../hooks/useInjectApplePayScript';
import { APPLE_PAY_SCRIPT_INJECTION_STATUSES } from '../../store';
import { ApplePayScriptInjectionStatus } from '../../types/applePay';
import { PaymentMethodId } from '../../types/paymentMethodId';
import { PaymentOptionSlide } from '../../types/paymentService';

type FilterCarouselSlidesParams = {
  paymentOptions?: PaymentOptionSlide[];
  applePayScriptInjectionStatus: ApplePayScriptInjectionStatus;
  isApplePayAvailableViaExternalScript: boolean;
  isApplePayAvailableViaNativeAPI: boolean;
};

export const filterCarouselSlides = ({
  paymentOptions,
  applePayScriptInjectionStatus,
  isApplePayAvailableViaExternalScript,
  isApplePayAvailableViaNativeAPI
}: FilterCarouselSlidesParams) => {
  if (
    applePayScriptInjectionStatus ===
    APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTING
  ) {
    return [];
  }

  const shouldExcludeGooglePay = isApplePayAvailableViaNativeAPI;
  const shouldExcludeApplePay =
    !isApplePayAvailableViaExternalScript && !isApplePayAvailableViaNativeAPI;

  return (
    paymentOptions?.filter(({ id }) => {
      if (id === undefined) {
        return true;
      }

      if (
        shouldExcludeApplePay &&
        (PAYMENT_SERVICE_IDS.APPLE_PAY.includes(id as number) ||
          PAYMENT_SERVICE_IDS.APPLE_PAY_DIRECT.includes(id as number) ||
          applePayPaymentMethodIds.includes(id as PaymentMethodId))
      ) {
        return false;
      }

      if (
        shouldExcludeGooglePay &&
        PAYMENT_SERVICE_IDS.GOOGLE_PAY.includes(id as number)
      ) {
        return false;
      }

      return true;
    }) ?? []
  );
};
