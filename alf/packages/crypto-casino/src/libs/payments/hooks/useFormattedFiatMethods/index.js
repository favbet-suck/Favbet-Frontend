import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  BROWSER_TYPES,
  detectBrowser,
  getCountryIdFromCookie
} from '@namespace/helpers';
import { PAYMENT_TYPES } from '@namespace/payments-sw';
import { useUserStore } from '@namespace/user/src/store';
import {
  APPLE_PAY_POSSIBLE_NAMES,
  PAYMENT_METHODS_COUNTRY_CONFIG as PAYMENT_METHODS_COUNTRY_DEFAULT_CONFIG,
  PAYMENT_METHODS_DEFAULT_TYPE,
  PAYMENT_METHODS_TYPE
} from '../../constants';

const normalizePaymentMethod = ({ name, type, icon }) => {
  const inputType = type.toLowerCase();

  const isApplePay = APPLE_PAY_POSSIBLE_NAMES.some(
    (item) => item.toLowerCase() === inputType
  );

  return {
    name,
    type:
      type === PAYMENT_METHODS_TYPE.BANK_TRANSFER
        ? PAYMENT_METHODS_DEFAULT_TYPE
        : type.toUpperCase(),
    ...(isApplePay && { appleSortType: 'APPLE_PAY' }),
    icon
  };
};

const getAvailablePaymentMethods = ({
  paymentMethods,
  isTester,
  testersPaymentMethods
}) => {
  const currentBrowser = detectBrowser();
  const isSafari = [BROWSER_TYPES.Safari, BROWSER_TYPES.MobileSafari].includes(
    currentBrowser
  );

  return paymentMethods.filter(({ type }) => {
    if (
      APPLE_PAY_POSSIBLE_NAMES.includes(type) &&
      (!window.ApplePaySession || !isSafari)
    ) {
      return false;
    }

    if (!isEmpty(testersPaymentMethods)) {
      return isTester ? true : !testersPaymentMethods.includes(String(type));
    }

    return true;
  });
};

const getPaymentMethodsOrderByCountry = ({
  countryId,
  type,
  paymentMethodsCountryConfig
}) => {
  const normalizedCountryId = countryId?.toUpperCase();

  const countriesActualConfig = isEmpty(paymentMethodsCountryConfig)
    ? PAYMENT_METHODS_COUNTRY_DEFAULT_CONFIG
    : paymentMethodsCountryConfig;

  const countryConfig =
    countriesActualConfig[normalizedCountryId] ||
    countriesActualConfig.DEFAULT ||
    {};

  const paymentTypeKey =
    type === PAYMENT_TYPES.WITHDRAW_FIAT ? 'WITHDRAW' : 'DEPOSIT';

  return countryConfig[paymentTypeKey] || [];
};

export const orderMethodsByPriority = (
  paymentMethods,
  paymentsMethodsOrder
) => {
  return paymentMethods.sort((a, b) => {
    const indexA = paymentsMethodsOrder.findIndex(
      (orderType) =>
        orderType.toLowerCase() === a.type.toLowerCase() ||
        orderType.toLowerCase() === a.appleSortType?.toLowerCase()
    );
    const indexB = paymentsMethodsOrder.findIndex(
      (orderType) =>
        orderType.toLowerCase() === b.type.toLowerCase() ||
        orderType.toLowerCase() === b.appleSortType?.toLowerCase()
    );

    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }

    if (indexA !== -1) {
      return -1;
    }
    if (indexB !== -1) {
      return 1;
    }

    return 0;
  });
};

export const useFormattedFiatMethods = (paymentMethods, type) => {
  const userId = useUserStore('id');
  const { paymentTestData = {}, paymentMethodsCountryConfig = {} } =
    useOtherSettings();
  const countryId = getCountryIdFromCookie();
  const { paymentMethodsTestData = {} } = paymentTestData;
  const {
    testerIds = [],
    testersPaymentMethods = [],
    testersPaymentMethodsDeposit = [],
    testersPaymentMethodsWithdraw = []
  } = paymentMethodsTestData;

  const map = {
    [PAYMENT_TYPES.DEPOSIT_FIAT]: testersPaymentMethodsDeposit,
    [PAYMENT_TYPES.WITHDRAW_FIAT]: testersPaymentMethodsWithdraw
  };

  const testersPaymentMethodsActual = map[type]?.length
    ? map[type]
    : testersPaymentMethods;

  return useMemo(() => {
    if (!paymentMethods?.length) {
      return [];
    }

    const isTester = testerIds.includes(String(userId));
    const availablePaymentMethods = getAvailablePaymentMethods({
      paymentMethods,
      isTester,
      testersPaymentMethods: testersPaymentMethodsActual
    });

    const normalizedPaymentMethods = availablePaymentMethods.map(
      normalizePaymentMethod
    );
    const orderedMethods = orderMethodsByPriority(
      normalizedPaymentMethods,
      getPaymentMethodsOrderByCountry({
        countryId,
        type,
        paymentMethodsCountryConfig
      })
    );

    return orderedMethods;
  }, [
    paymentMethods,
    userId,
    testerIds,
    testersPaymentMethodsActual,
    countryId,
    type,
    paymentMethodsCountryConfig
  ]);
};
