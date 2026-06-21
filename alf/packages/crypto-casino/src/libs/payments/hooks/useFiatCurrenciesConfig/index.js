import { useMemo } from 'react';
import { uniqBy } from 'lodash-es';
import { useGetCustomPaymentService } from '@namespace/payments-sw';

const DEFAULT_MIN_SUM = 10;
const DEFAULT_MAX_SUM = 1000;

export const useFiatCurrenciesConfig = (type, selectedFiat) => {
  const { data = {}, isPaymentServicesLoaded } =
    useGetCustomPaymentService(type);

  const allUniquePaymentMethods = useMemo(() => {
    return uniqBy(
      Object.values(data).flatMap((service) => service.paymentMethods),
      'type'
    );
  }, [data]);

  const limits = useMemo(() => {
    if (selectedFiat && data) {
      const selectedService = Object.values(data).find(
        (service) => service.name === selectedFiat
      );
      if (selectedService) {
        const {
          minDeposit,
          maxDeposit,
          minWithdrawal,
          maxWithdrawal,
          paymentMethods
        } = selectedService;
        return {
          min: minDeposit ?? minWithdrawal ?? DEFAULT_MIN_SUM,
          max: maxDeposit ?? maxWithdrawal ?? DEFAULT_MAX_SUM,
          paymentMethods
        };
      }
    }
    return { min: null, max: null, paymentMethods: [] };
  }, [selectedFiat, data]);

  return {
    limits,
    isPaymentServicesLoaded,
    allUniquePaymentMethods
  };
};
