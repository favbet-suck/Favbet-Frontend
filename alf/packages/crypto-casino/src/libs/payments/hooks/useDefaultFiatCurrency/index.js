import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useGetCustomPaymentService } from '@namespace/payments-sw';

export const useDefaultFiatCurrency = (type) => {
  const { data = {} } = useGetCustomPaymentService(type);
  const { defaultFiatCurrency = 'EUR' } = useOtherSettings();

  const defaultCurrency = useMemo(() => {
    if (data) {
      const services = Object.values(data);

      const defaultCurrencyCountry = services.find(
        (service) => service.isDefault
      );

      if (defaultCurrencyCountry) {
        return defaultCurrencyCountry.name;
      }

      const allDefaultFalse = services.every(
        (service) => service.isDefault === false
      );

      if (allDefaultFalse) {
        const defaultService = services.find(
          (service) => service.name === defaultFiatCurrency
        );

        if (defaultService) {
          return defaultService.name;
        }

        return services.length > 0 ? services[0].name : null;
      }
    }
    return null;
  }, [data]);

  return defaultCurrency;
};
