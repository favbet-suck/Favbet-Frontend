import { forwardRef, useEffect, useMemo, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES } from '@namespace/payments-sw';
import {
  getOffRampAllowance,
  getOnRampAllowance
} from '../../../../../../../../libs/payments/api';
import { NotSupportedMessage } from '../../../NotSupportedMessage';
import { CryptoCard } from './components/CryptoCard';
import { ShowMoreCryptoCard } from './components/ShowMoreCryptoCard';

import styles from './index.module.css';

const cryptoMethods = [
  {
    icon: 'AlchemyPay',
    name: 'AlchemyPay',
    method: 'alchemypay'
  },
  {
    icon: 'Banxa',
    name: 'Banxa',
    method: 'banxa'
  },
  {
    icon: 'MoonPay',
    name: 'MoonPay',
    method: 'moonpay'
  }
];

export const CryptoMethods = forwardRef(
  (
    {
      currency,
      type,
      method,
      setMethod,
      isCrypto,
      setIsCrypto,
      setIsPaymentSelected,
      onChangeCurrency,
      cryptoCurrencyList,
      isDesktop,
      setIsShowSuccessModal
    },
    ref
  ) => {
    const [providersList, setProvidersList] = useState([]);
    const [showAllCurrencies, setShowAllCurrencies] = useState(true);
    const checkRampAllowance = async (actualType) => {
      const getRampAllowance =
        actualType === PAYMENT_TYPES.BUY_CRYPTO
          ? getOnRampAllowance
          : getOffRampAllowance;
      const [, result] = await asyncAttempt(getRampAllowance);

      if (result && setProvidersList) {
        setProvidersList(result);
      }
    };
    useEffect(() => {
      checkRampAllowance(
        type === PAYMENT_TYPES.DEPOSIT
          ? PAYMENT_TYPES.BUY_CRYPTO
          : PAYMENT_TYPES.SELL_CRYPTO
      );
    }, [type]);
    const { t } = useI18n();
    const handleChangeCurrency = (isCryptoCurrency, value) => {
      setMethod('crypto');
      onChangeCurrency({ isCrypto: isCryptoCurrency, value });
      setIsShowSuccessModal(false);
      setIsPaymentSelected(true);
    };
    const handleChangeMethod = (methodName) => {
      if (!isCrypto) {
        setIsCrypto(true);
      }
      setIsShowSuccessModal(false);
      setMethod(methodName);
      setIsPaymentSelected(true);
    };

    const mergedProviders = cryptoMethods.map((provider) => ({
      ...provider,
      isAllowed:
        providersList?.find(
          (item) =>
            item?.providerId?.toLowerCase() === provider.method.toLowerCase()
        )?.isAllowed ?? false
    }));

    const allMethodsFalse = useMemo(
      () => providersList.every((provider) => !provider.isAllowed),
      [providersList]
    );

    const cols = isDesktop ? 5 : 4;
    const toggleVisible = cryptoCurrencyList.length > cols;

    const visibleCurrencyList = cryptoCurrencyList.slice(
      0,
      toggleVisible ? cols - 1 : cols
    );
    const hiddenCurrencyList = cryptoCurrencyList.slice(cols - 1);

    return (
      <Box className={styles.wrapper} direction="column">
        <AText
          size="xl"
          color="po_subheader_txt_color_1"
          breed="B"
          className={styles.title}
        >
          {t('web.paymentsPopup.methods.crypto.title')}
        </AText>
        <Box direction="column" gap="m">
          <Box gap="xs" className={styles.currencyListWrapper}>
            {visibleCurrencyList.map(
              ({ iconSrc, title, isCrypto: isCryptoCurrency, value }) => (
                <CryptoCard
                  key={`currency-${title}`}
                  isActive={
                    value === currency && method === 'crypto' && isDesktop
                  }
                  onClick={() => handleChangeCurrency(isCryptoCurrency, value)}
                  title={title}
                  iconSrc={iconSrc}
                  ref={ref}
                />
              )
            )}
            {toggleVisible && !showAllCurrencies && (
              <ShowMoreCryptoCard
                title="showAll"
                icon="right"
                onClick={() => setShowAllCurrencies(true)}
              />
            )}
            {hiddenCurrencyList.map(
              ({ iconSrc, title, isCrypto: isCryptoCurrency, value }) => (
                <Box
                  key={`currency-${title}`}
                  className={
                    showAllCurrencies
                      ? styles.expandedItem
                      : styles.collapsedItem
                  }
                >
                  <CryptoCard
                    isActive={
                      value === currency && method === 'crypto' && isDesktop
                    }
                    onClick={() =>
                      handleChangeCurrency(isCryptoCurrency, value)
                    }
                    title={title}
                    iconSrc={iconSrc}
                    ref={ref}
                  />
                </Box>
              )
            )}
            {showAllCurrencies && toggleVisible && (
              <ShowMoreCryptoCard
                title="showLess"
                icon="left"
                onClick={() => setShowAllCurrencies(false)}
              />
            )}
          </Box>
          <Box direction="column" gap="s">
            <AText
              size="xl"
              color="po_subheader_txt_color_1"
              breed="B"
              className={styles.title}
            >
              {t(`web.paymentsPopup.methods.crypto.${type}.subtitle`)}
            </AText>
            {allMethodsFalse ? (
              <NotSupportedMessage
                message={t(
                  `web.paymentsPopup.methods.crypto.${type}.notSupported`
                )}
              />
            ) : (
              <Box className={styles.methodsWrapper}>
                {mergedProviders?.map(
                  ({ icon, name, method: methodName, isAllowed }) => (
                    <CryptoCard
                      key={`method-${name}`}
                      isActive={method === methodName && isDesktop}
                      onClick={() => handleChangeMethod(methodName)}
                      isDisabled={!isAllowed}
                      title={name}
                      icon={icon}
                      ref={ref}
                    />
                  )
                )}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    );
  }
);
