import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import { createApplePaySessionRequestPayload } from '../../utils';

// eslint-disable-next-line import/no-mutable-exports
export let session: ApplePaySession;

export const useApplePaySession = ({ label }: { label?: string }) => {
  const countryCode = useUserStore('countryId');
  const { currency: currencyCode } = useActiveWalletFields(['currency']);

  const init = (amount: string) => {
    try {
      const request = createApplePaySessionRequestPayload(
        countryCode,
        currencyCode,
        amount,
        label
      ) as ApplePayJS.ApplePayPaymentRequest;

      session = new ApplePaySession(3, request);
    } catch (e) {
      console.log(e);
    }

    return session;
  };

  return init;
};
