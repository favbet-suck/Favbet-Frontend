import { useCallback, useMemo } from 'react';
import { keyBy, mapValues } from 'lodash-es';
import {
  paymentsActions,
  STORE_PROPS,
  useGetPaymentService,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '@namespace/payments-sw';
import { DropdownIcon } from '../../common/DropdownIcon';
import { useSortCurrenciesByWalletsSettings } from '../useSortCurrenciesByWalletsSettings';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;
const { SET_ACTIVE_SERVICE } = paymentsActions;

const createSelectOption = (title, value, icon) => ({
  value,
  title,
  iconElement: icon ? <DropdownIcon icon={icon} title={title} /> : null
});

export const usePaymentService = (type = '') => {
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { serviceId: activeServiceId } =
    useGetPaymentService(activePaymentType);
  const currencies = useGetPaymentSystemsByType(type);

  const sortedCurrencies = useSortCurrenciesByWalletsSettings(
    currencies,
    'currencyCode'
  );

  const currencyOptions = useMemo(
    () =>
      sortedCurrencies.map(
        ({ name, currencyCodeText: text, serviceId, icon }) => {
          const title = `${text} (${name})`;
          return createSelectOption(title, serviceId, icon);
        }
      ),
    [sortedCurrencies]
  );
  const currencyCodeByServiceId = useMemo(
    () => mapValues(keyBy(sortedCurrencies, 'serviceId'), 'name'),
    [sortedCurrencies]
  );

  const selectedCurrencyOption = useMemo(
    () => currencyOptions.find(({ value }) => value === activeServiceId),
    [activeServiceId, currencyOptions]
  );
  const { value: activeCurrencyValue } = selectedCurrencyOption || {};

  const handleCurrencyChange = useCallback((value) => {
    const currentValue = value?.value || value;
    if (currentValue) {
      SET_ACTIVE_SERVICE(Number(currentValue));
    }
  }, []);

  return {
    currencyOptions,
    activeCurrencyValue,
    activeCurrencyCode: currencyCodeByServiceId[activeCurrencyValue],
    handleCurrencyChange,
    currencyCodeByServiceId
  };
};
