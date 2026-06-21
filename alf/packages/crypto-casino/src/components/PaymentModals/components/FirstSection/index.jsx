import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { isEmpty, uniqBy } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useScrollWithShadow } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  CURRENCY_TYPE,
  PAYMENT_TYPES,
  paymentsActions
} from '@namespace/payments-sw';
import { FIAT_IDS } from '../../../../libs/payments/constants';
import {
  useAvailableCurrency,
  usePaymentService
} from '../../../../libs/payments/hooks';
import { TABS } from '../../constants';
import { Switcher } from '../Switcher';
import { ActiveBonusTimer } from './components/ActiveBonusTimer';
import { CurrencySelect } from './components/CurrencySelect';
import { ModalPaymentMethods } from './components/ModalPaymentMethods';

import styles from './index.module.css';

const { SET_ACTIVE_SERVICE } = paymentsActions;

const CRYPTO_PROVIDERS = ['moonpay', 'banxa', 'alchemypay'];

export const FirstSection = ({
  type,
  setType,
  isCrypto,
  setIsCrypto,
  setCurrency,
  currency,
  setMethod,
  method,
  redirectUrl,
  isPaymentSelected,
  setIsPaymentSelected,
  defaultFiatCurrencyByCountry,
  onClose,
  setIsShowSuccessModal,
  fiatMethods,
  isAllPaymentMethodsEmpty
}) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const prevMethodRef = useRef(method);
  const activeRef = useRef(null);
  const scrollableRef = useRef(null);
  const [isOpenCurrencyPopup, setIsOpenCurrencyPopup] = useState(false);
  const { shadowTop, shadowBottom, onScrollHandler } =
    useScrollWithShadow(scrollableRef);

  const { currencyOptions, activeCurrencyValue, handleCurrencyChange } =
    usePaymentService(type);

  const { availableCurrency: availableCurrencyOptions } =
    useAvailableCurrency();

  const uniqueCurrencyOptions = uniqBy(
    currencyOptions,
    (option) => option.title
  );

  const normalizedCryptoCurrencyOptions = uniqueCurrencyOptions.map(
    (option) => ({
      value: option.value,
      title: option.title,
      iconSrc: option.iconElement?.props?.icon,
      isCrypto: true
    })
  );
  const normalizedCryptoCurrencyList = normalizedCryptoCurrencyOptions.map(
    (option) => ({
      ...option,
      title: option.title.split('(')[1].split(')')[0]
    })
  );

  const normalizedAvailableCurrencyOptions = availableCurrencyOptions.map(
    (option) => ({
      value: option.currency,
      title: option.currency,
      text: option.name,
      icon: option.currency
    })
  );

  const handleChangeCurrency = (newCurrency) => {
    const nextIsCrypto = Boolean(newCurrency?.isCrypto);
    handleCurrencyChange(newCurrency);
    setCurrency(newCurrency?.value);
    setIsShowSuccessModal(false);
    setIsCrypto(nextIsCrypto);

    if (nextIsCrypto && !CRYPTO_PROVIDERS.includes(method)) {
      setMethod(CURRENCY_TYPE.CRYPTO);
    }

    if (!nextIsCrypto) {
      const serviceId = FIAT_IDS[newCurrency.value];
      if (serviceId) {
        SET_ACTIVE_SERVICE(serviceId);
      }
    }
  };

  useEffect(() => {
    if (isCrypto && activeCurrencyValue !== currency) {
      SET_ACTIVE_SERVICE(currency);
    }
  }, [activeCurrencyValue]);

  useEffect(() => {
    const isCryptoCurrencyAvailable = !isEmpty(normalizedCryptoCurrencyOptions);

    if (!isCrypto && isAllPaymentMethodsEmpty && isCryptoCurrencyAvailable) {
      const cryptoCurrency = normalizedCryptoCurrencyOptions?.[0];

      if (cryptoCurrency) {
        handleChangeCurrency(cryptoCurrency);
        setMethod(CURRENCY_TYPE.CRYPTO);
      }
    }
  }, [
    isAllPaymentMethodsEmpty,
    normalizedCryptoCurrencyOptions,
    isCrypto,
    setMethod
  ]);

  useEffect(() => {
    const firstCryptoValue = normalizedCryptoCurrencyOptions[0]?.value;
    const prevCrypto = CRYPTO_PROVIDERS.includes(prevMethodRef.current);
    const currentCrypto = CRYPTO_PROVIDERS.includes(method);

    if (
      !prevCrypto &&
      currentCrypto &&
      firstCryptoValue &&
      currency !== firstCryptoValue
    ) {
      handleCurrencyChange({ value: firstCryptoValue, isCrypto: true });
      setCurrency(firstCryptoValue);
      setIsShowSuccessModal(false);
    }
    prevMethodRef.current = method;
  }, [method, currency, setIsShowSuccessModal]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      block: 'center',
      inline: 'nearest',
      behavior: 'smooth'
    });
  }, [method]);

  if (!isDesktop && (isPaymentSelected || redirectUrl)) {
    return null;
  }

  return (
    <Box
      direction="column"
      className={clsx(
        styles.globalWrapper,
        { [styles.shadowTop]: isDesktop && shadowTop },
        { [styles.shadowBottom]: isDesktop && shadowBottom }
      )}
    >
      <Box
        ref={scrollableRef}
        className={clsx(
          styles.wrapper,
          isOpenCurrencyPopup && !isDesktop && styles.wrapperVisibleMobile,
          { [styles.modal]: redirectUrl }
        )}
        direction="column"
        gap="ms"
        onTouchMoveCapture={(e) => e.stopPropagation()}
        onScroll={onScrollHandler}
      >
        <Box gap="ms" direction="column">
          <Box gap="m" className={styles.switcherWrapper}>
            <Switcher
              type={type}
              setType={(v) => {
                setType(v);
                setIsShowSuccessModal(false);
                !isCrypto && setMethod(null);
              }}
            />
            <Box className={styles.closeButton} onClick={onClose}>
              <Icon name="icons/general/action/close" size="s" />
            </Box>
          </Box>
          <Box direction="column">
            <Box
              className={styles.currencySelectWrapper}
              gap="s"
              direction="column"
            >
              <AText className={styles.currencySelectTitle} color="input_txt">
                {t(`web.paymentsPopup.currencySelect.${type}`)}
              </AText>
              <CurrencySelect
                isAllPaymentMethodsEmpty={isAllPaymentMethodsEmpty}
                cryptoItems={normalizedCryptoCurrencyOptions}
                fiatItems={normalizedAvailableCurrencyOptions}
                setIsOpenCurrencyPopup={setIsOpenCurrencyPopup}
                setMethod={setMethod}
                value={currency || activeCurrencyValue}
                onChange={handleChangeCurrency}
                isCrypto={isCrypto}
                initialTab={isCrypto ? TABS.CRYPTO : TABS.FIAT}
                title={t(`web.paymentsPopup.currencySelect.${type}`)}
                type={type}
              />
            </Box>
            {type === PAYMENT_TYPES.DEPOSIT && <ActiveBonusTimer />}
            <ModalPaymentMethods
              type={type}
              isCrypto={isCrypto}
              setIsCrypto={setIsCrypto}
              currency={currency}
              setCurrency={setCurrency}
              method={method}
              setMethod={setMethod}
              setIsPaymentSelected={setIsPaymentSelected}
              cryptoCurrencyList={normalizedCryptoCurrencyList}
              onChangeCurrency={handleChangeCurrency}
              setIsShowSuccessModal={setIsShowSuccessModal}
              defaultFiatCurrencyByCountry={defaultFiatCurrencyByCountry}
              isDesktop={isDesktop}
              ref={activeRef}
              fiatMethods={fiatMethods}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
