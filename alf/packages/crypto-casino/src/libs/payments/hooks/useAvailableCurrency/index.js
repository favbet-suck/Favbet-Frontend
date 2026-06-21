import { useMemo } from 'react';
import { filter, includes, keyBy } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  PAYMENT_TYPES,
  useGetCustomPaymentService
} from '@namespace/payments-sw';

export const useAvailableCurrency = (type = PAYMENT_TYPES.DEPOSIT_FIAT) => {
  const { data = {} } = useGetCustomPaymentService(type);
  const { crypto = {} } = useOtherSettings();
  const { fiatCurrencies = [] } = crypto;

  const availableCurrency = useMemo(() => {
    const availableCurrencyCodes = Object.keys(keyBy(data, 'name'));

    return filter(fiatCurrencies, (item) =>
      includes(availableCurrencyCodes, item.currency)
    );
  }, [data, fiatCurrencies]);

  return {
    availableCurrency
  };
};
