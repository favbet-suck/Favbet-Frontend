import { useEffect } from 'react';
import {
  isServiceIdInPaymentServices,
  PAYMENT_TYPES,
  paymentsActions,
  STORE_PROPS,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useSortCurrenciesByWalletsSettings } from '../useSortCurrenciesByWalletsSettings';

const { ACTIVE_SERVICE_ID, IS_PAYMENT_SERVICES_LOADED } = STORE_PROPS;

const { SET_ACTIVE_SERVICE } = paymentsActions;

export const useSetActivePaymentService = (type = PAYMENT_TYPES.DEPOSIT) => {
  const { activeServiceId: serviceId, isPaymentServicesLoaded } =
    usePaymentsStore([ACTIVE_SERVICE_ID, IS_PAYMENT_SERVICES_LOADED]);

  const isFiatService =
    type === PAYMENT_TYPES.DEPOSIT_FIAT || type === PAYMENT_TYPES.WITHDRAW_FIAT;

  // We need to pass the type to avoid stale activePaymentType from store during render,
  // this ensures we get the correct services for the current payment type
  const paymentsServices = useGetPaymentSystemsByType(type);

  const sortedPaymentServices = useSortCurrenciesByWalletsSettings(
    paymentsServices,
    'currencyCode'
  );

  useEffect(() => {
    const isActiveIdAvailable = isServiceIdInPaymentServices(
      serviceId,
      paymentsServices
    );

    const shouldSelectDefault =
      (!serviceId || !isActiveIdAvailable) && sortedPaymentServices?.length;

    if (shouldSelectDefault && !isFiatService) {
      SET_ACTIVE_SERVICE(sortedPaymentServices[0]?.serviceId);
    }
  }, [sortedPaymentServices, serviceId]);

  return {
    isPaymentServicesLoaded
  };
};
