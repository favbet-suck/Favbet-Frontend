import { forwardRef } from 'react';
import { Box } from '@alf/uikit';
import { CryptoMethods } from './components/CryptoMethods';
import { FiatMethods } from './components/FiatMethods';

import styles from './index.module.css';

export const ModalPaymentMethods = forwardRef(
  (
    {
      isCrypto,
      setIsCrypto,
      currency,
      setCurrency,
      setMethod,
      setIsPaymentSelected,
      method,
      cryptoCurrencyList,
      onChangeCurrency,
      type,
      defaultFiatCurrencyByCountry,
      isDesktop,
      setIsShowSuccessModal,
      fiatMethods
    },
    ref
  ) => {
    return (
      <Box className={styles.wrapper} direction="column" gap="ms">
        <Box direction="column" gap="ms">
          <FiatMethods
            methods={fiatMethods}
            setCurrency={setCurrency}
            setMethod={setMethod}
            setIsPaymentSelected={setIsPaymentSelected}
            method={method}
            isCrypto={isCrypto}
            setIsCrypto={setIsCrypto}
            type={type}
            defaultFiatCurrencyByCountry={defaultFiatCurrencyByCountry}
            setIsShowSuccessModal={setIsShowSuccessModal}
            isDesktop={isDesktop}
            ref={ref}
          />
          <CryptoMethods
            method={method}
            type={type}
            setMethod={setMethod}
            isCrypto={isCrypto}
            setIsCrypto={setIsCrypto}
            currency={currency}
            setCurrency={setCurrency}
            setIsPaymentSelected={setIsPaymentSelected}
            onChangeCurrency={onChangeCurrency}
            cryptoCurrencyList={cryptoCurrencyList}
            isDesktop={isDesktop}
            setIsShowSuccessModal={setIsShowSuccessModal}
            ref={ref}
          />
        </Box>
      </Box>
    );
  }
);
