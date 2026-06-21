import { PAYMENT_TYPES } from '@namespace/payments-sw';
import { useAvailableCurrency } from '../useAvailableCurrency';
import { usePaymentService } from '../usePaymentService';

export const useGetAnyTypeCurrencyValue = () => {
  const { availableCurrency = [] } = useAvailableCurrency();
  const { currencyOptions = [] } = usePaymentService(PAYMENT_TYPES.DEPOSIT);

  return (currency) => {
    if (!currency) {
      return {};
    }

    const isCurrencyCode = typeof currency === 'number';

    const fiatCurrency = availableCurrency.find(
      (item) => item.currency === currency
    );

    // function adapted to search for currency by name or code (for crypto)
    const cryptoCurrency = currencyOptions.find((item) =>
      isCurrencyCode ? item.value === currency : item.title.includes(currency)
    );

    return {
      raw: fiatCurrency || cryptoCurrency,
      fiatCurrencyValue: fiatCurrency?.currency,
      cryptoCurrencyValue: cryptoCurrency?.value
    };
  };
};
