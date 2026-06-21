import { useCallback, useMemo } from 'react';
import { isEmpty } from 'ramda';
import { useOtherSettings } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { useGetThemeConfig } from '@namespace/themes';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import { getPayments } from '../../api/config';
import { getPaymentMethods } from '../../api/getPaymentMethods';
import { getPaymentRedirectMap } from '../../api/getPaymentRedirectMap';
import { paymentsActions } from '../../store';
import { normalizePaymentMethods } from '../../utils/normalizePaymentMethods';
import { normalizePaymentServices } from '../../utils/normalizePaymentServices';
import { usePaymentMethodsDescription } from '../usePaymentMethodsDescription';
import { usePaymentMode } from '../usePaymentMode';
import { usePSDescriptions } from '../usePSDescriptions';

const { GET_SW_CONFIG, SET_PAYMENT_METHODS } = paymentsActions;

export const useGetPaymentConfigSWRequest = () => {
  const { getPaymentsConfig } = useGetThemeConfig('PaymentConfigSW');
  const { isPaymentMethodMode } = usePaymentMode();
  const userId = useUserStore('id');
  const { currency } = useActiveWalletFields(['currency']);

  const paymentServicesDescription = usePSDescriptions();
  const paymentMethodsDescription = usePaymentMethodsDescription();
  const { crypto: cryptoConfig = {} } = useOtherSettings();

  const updatePaymentServicesConfig = useCallback(async () => {
    if (!isEmpty(paymentServicesDescription)) {
      const getConfig = getPaymentsConfig || getPayments;
      const paymentSystems = await getConfig(userId);
      // TODO: Temporary workaround to avoid CMS caching. Will be deprecated after the balancer implementation.
      const paymentRedirectMap = await getPaymentRedirectMap();
      const body = normalizePaymentServices(
        paymentSystems || {},
        paymentServicesDescription,
        currency,
        cryptoConfig,
        paymentRedirectMap
      );

      GET_SW_CONFIG(body);
    }
  }, [
    cryptoConfig,
    currency,
    getPaymentsConfig,
    userId,
    paymentServicesDescription
  ]);

  const updatePaymentMethodsConfig = useCallback(async () => {
    if (!isEmpty(paymentMethodsDescription)) {
      const [error, paymentMethods] = await asyncAttempt(getPaymentMethods);

      if (!error) {
        const normalizedPaymentMethods = normalizePaymentMethods(
          paymentMethods,
          paymentMethodsDescription,
          currency
        );

        SET_PAYMENT_METHODS(normalizedPaymentMethods);
      }
    }
  }, [paymentMethodsDescription, currency]);

  return useMemo(
    () =>
      isPaymentMethodMode
        ? updatePaymentMethodsConfig
        : updatePaymentServicesConfig,
    [
      isPaymentMethodMode,
      updatePaymentMethodsConfig,
      updatePaymentServicesConfig
    ]
  );
};
