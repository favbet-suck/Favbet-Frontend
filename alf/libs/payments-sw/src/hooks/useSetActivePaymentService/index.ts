import { useEffect } from 'react';
import {
  paymentsActions,
  STORE_PROPS,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '../../store';
import { isServiceIdInPaymentServices } from '../../utils/isServiceIdInPaymentServices';

const { ACTIVE_SERVICE_ID, IS_PAYMENT_SERVICES_LOADED } = STORE_PROPS;

const { SET_ACTIVE_SERVICE } = paymentsActions;

export const useSetActivePaymentService = () => {
  const { activeServiceId: serviceId, isPaymentServicesLoaded } =
    usePaymentsStore([ACTIVE_SERVICE_ID, IS_PAYMENT_SERVICES_LOADED]);
  const paymentsServices = useGetPaymentSystemsByType();

  useEffect(() => {
    const isActiveIdAvailable = isServiceIdInPaymentServices(
      serviceId,
      paymentsServices
    );
    if ((!serviceId || !isActiveIdAvailable) && paymentsServices?.length) {
      SET_ACTIVE_SERVICE(paymentsServices[0]?.serviceId);
    }
  }, [paymentsServices, serviceId]);
  return {
    isPaymentServicesLoaded
  };
};
