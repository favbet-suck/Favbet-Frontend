import { uniqBy } from 'lodash-es';
import { useGetCustomPaymentService } from '@namespace/payments-sw';
import { useFormattedFiatMethods } from '../useFormattedFiatMethods';

export const useIsFiatMethodsAllowed = (activePaymentType) => {
  const { data = {}, isPaymentServicesLoaded } =
    useGetCustomPaymentService(activePaymentType);

  const formattedFiatMethods = useFormattedFiatMethods(
    uniqBy(
      Object.values(data).flatMap((service) => service.paymentMethods),
      'type'
    ),
    activePaymentType
  );

  const isAllPaymentMethodsEmpty =
    formattedFiatMethods.length === 0 && isPaymentServicesLoaded;

  return {
    isAllPaymentMethodsEmpty
  };
};
