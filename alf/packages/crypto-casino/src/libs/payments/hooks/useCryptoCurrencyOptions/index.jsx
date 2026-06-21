import { useGetPaymentSystemsByType } from '@namespace/payments-sw';
import { DropdownIcon } from '../../common/DropdownIcon';

export const useCryptoCurrencyOptions = () => {
  const cryptoCurrencies = useGetPaymentSystemsByType();

  const uniqueCryptoCurrencies = cryptoCurrencies.filter(
    (item, index, self) =>
      index === self.findIndex((t) => t.currencyCode === item.currencyCode)
  );

  const selectOptions = uniqueCryptoCurrencies.map(
    ({ currencyCode, icon }) => ({
      value: currencyCode,
      title: currencyCode,
      iconElement: icon ? (
        <DropdownIcon icon={icon} title={currencyCode} />
      ) : null
    })
  );

  return selectOptions;
};
