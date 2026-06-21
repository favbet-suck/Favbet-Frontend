import { useCallback, useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { CURRENCY_TYPE } from '@namespace/payments-sw';
import { useUrlParamManager, useURLParams } from '@namespace/router';
import { usePaymentService } from '../../../libs/payments/hooks';

export const useInitializePaymentState = ({
  defaultFiatCurrencyByCountry,
  isAllPaymentMethodsEmpty,
  bettingCurrency,
  type,
  chosenCurrency,
  isDesktop,
  getAnyTypeCurrencyValue,
  isFiatCurrency,
  setChosenCurrency,
  setIsCrypto,
  setChosenMethod,
  setIsPaymentSelected,
  fiatMethods = [],
  isPaymentServicesLoaded
}) => {
  const { handleCurrencyChange, currencyCodeByServiceId, currencyOptions } =
    usePaymentService(type);
  const { deleteParam } = useUrlParamManager();
  const { bonusCurrency: bonusCurrencyParam } = useURLParams();

  const currencyServiceIdByCode = Object.fromEntries(
    Object.entries(currencyCodeByServiceId || {}).map(([id, code]) => [
      code,
      id
    ])
  );

  const setDefaultCrypto = () => {
    const currency = currencyOptions[0].value;
    setIsCrypto(true);
    setChosenMethod(CURRENCY_TYPE.CRYPTO);
    setChosenCurrency(currency);

    if (currency) {
      handleCurrencyChange(currency);
    }
  };

  const applySelection = useCallback(
    // applyMethod used to set correct currency for the case redirecting from bonus to the second step instantly (for mobile)
    (currency, applyMethod) => {
      const isFiat = isFiatCurrency(currency);

      const noFiatMethodsAvailable =
        isPaymentServicesLoaded && isEmpty(fiatMethods);

      const fiatMethod =
        applyMethod && !isEmpty(fiatMethods) ? fiatMethods[0].type : null;

      if (!isDesktop && bonusCurrencyParam) {
        setIsPaymentSelected(true);
      }

      if (isFiat && noFiatMethodsAvailable && applyMethod) {
        setDefaultCrypto();

        return;
      }

      setIsCrypto(!isFiat);
      setChosenMethod(isFiat ? fiatMethod : CURRENCY_TYPE.CRYPTO);
      setChosenCurrency(currency);

      const serviceId = isFiat ? currencyServiceIdByCode[currency] : currency;
      if (serviceId) {
        handleCurrencyChange(serviceId);
      }
    },
    [
      isPaymentServicesLoaded,
      fiatMethods,
      isDesktop,
      bonusCurrencyParam,
      currencyServiceIdByCode
    ]
  );

  const resolveBonusCurrency = (value) => {
    const isFiat = isFiatCurrency(value);
    const normalized = isFiat ? value : Number(value);
    const { raw } = getAnyTypeCurrencyValue(normalized);

    return isEmpty(raw) ? defaultFiatCurrencyByCountry : normalized;
  };

  useEffect(() => {
    if (bonusCurrencyParam) {
      applySelection(resolveBonusCurrency(bonusCurrencyParam), true);
      deleteParam('bonusCurrency');

      return;
    }

    if (chosenCurrency) {
      return;
    }

    if (isAllPaymentMethodsEmpty || !isFiatCurrency(bettingCurrency)) {
      applySelection(bettingCurrency);

      return;
    }

    if (defaultFiatCurrencyByCountry) {
      applySelection(defaultFiatCurrencyByCountry);
    }
  }, [
    defaultFiatCurrencyByCountry,
    isAllPaymentMethodsEmpty,
    bettingCurrency,
    type,
    bonusCurrencyParam,
    applySelection
  ]);
};
