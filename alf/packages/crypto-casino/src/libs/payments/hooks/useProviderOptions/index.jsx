import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { useI18n } from '@namespace/i18n';
import {
  PAYMENT_TYPES,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { DropdownIcon } from '../../common/DropdownIcon';

export const useProviderOptions = (
  providerFieldName,
  currencyFieldName,
  selectedCurrencyProp
) => {
  const { t } = useI18n();
  const { paymentServices, cryptoLimits, isServiceAllowed, activePaymentType } =
    usePaymentsStore([
      STORE_PROPS.PAYMENT_SERVICES,
      STORE_PROPS.CRYPTO_LIMITS,
      STORE_PROPS.IS_SERVICE_ALLOWED,
      STORE_PROPS.ACTIVE_PAYMENT_TYPE
    ]);
  const { providers = [], sellCrypto = {} } = paymentServices;
  const { data: sellCryptoData = {} } = sellCrypto;
  const { watch } = useFormContext();
  const selectedProviderId = watch(providerFieldName);
  const cryptoWatch = watch(currencyFieldName);
  const selectedCurrency = useMemo(
    () =>
      selectedCurrencyProp
        ? {
            ...cryptoWatch,
            ...(selectedCurrencyProp
              ? { cryptoCurrency: selectedCurrencyProp }
              : {})
          }
        : cryptoWatch,
    [selectedCurrencyProp, currencyFieldName, watch]
  );

  const { providers: providerAllowenceData } = isServiceAllowed;

  const selectOptions = useMemo(
    () =>
      providers.map(({ providerId, providerText, icon }) => {
        let isAllowedCurrency = true;
        if (activePaymentType === PAYMENT_TYPES.SELL_CRYPTO) {
          const allowedCurrencyList = Object.values(sellCryptoData)
            .filter(({ providerId: id }) => id === providerId)
            .map(({ currencyCode }) => currencyCode);
          isAllowedCurrency = allowedCurrencyList.includes(selectedCurrency);
        }
        const isAllowed = providerAllowenceData[providerId];
        const isLimitsNotRequested = cryptoLimits === null;

        const isConversionDataAvailable = Boolean(cryptoLimits?.rates?.length);
        const isRateAvailable = Boolean(
          cryptoLimits?.rates?.find(
            ({ providerId: rateProviderId }) => rateProviderId === providerId
          )
        );

        const isOutOfLimits =
          isRateAvailable &&
          !cryptoLimits.rates.find(
            ({ providerId: rateProviderId }) => rateProviderId === providerId
          ).isInLimits;

        const cryptoAmount = cryptoLimits?.rates?.find(
          ({ providerId: rateProviderId }) => rateProviderId === providerId
        )?.cryptoAmount;

        const cryptoLimitsTitle = `${providerText} ${cryptoLimits?.cryptoCurrency} ${cryptoAmount}`;
        const notAllowedTitle = `${providerText} <span>${t('web.onramp.dropdown.provider.notsupported')}</span>`;
        const isNotSupported =
          !isAllowed ||
          !isRateAvailable ||
          !isConversionDataAvailable ||
          isOutOfLimits ||
          !isAllowedCurrency;
        const dynamicOptionTitle = isNotSupported
          ? notAllowedTitle
          : cryptoLimitsTitle;
        const isProviderTextTitle =
          activePaymentType === PAYMENT_TYPES.SELL_CRYPTO
            ? isLimitsNotRequested && isAllowed && isAllowedCurrency
            : isLimitsNotRequested && isAllowed;
        const optionTitle = isProviderTextTitle
          ? providerText
          : dynamicOptionTitle;
        return {
          value: providerId,
          title: optionTitle,
          iconElement: icon ? (
            <DropdownIcon icon={icon} title={providerText} />
          ) : null,
          isDisabled:
            !isAllowed ||
            !isAllowedCurrency ||
            (!isLimitsNotRequested && (!isRateAvailable || isOutOfLimits))
        };
      }),
    [
      providers,
      activePaymentType,
      providerAllowenceData,
      cryptoLimits,
      sellCryptoData,
      selectedCurrency
    ]
  );

  const { isDisabled } =
    useMemo(
      () => selectOptions.find(({ value }) => value === selectedProviderId),
      [selectOptions, selectedProviderId]
    ) || {};

  return {
    selectOptions,
    isSelectedProviderSupported: !isDisabled,
    cryptoAmount: useMemo(
      () =>
        cryptoLimits?.rates?.find(
          ({ providerId: rateProviderId }) =>
            rateProviderId === selectedProviderId
        )?.cryptoAmount,
      [cryptoLimits, selectedProviderId]
    )
  };
};
