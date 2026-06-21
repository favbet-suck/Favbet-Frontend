import { useCallback, useEffect, useRef, useState } from 'react';
import { AText, Box, useOnClickOutside } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Control } from '@namespace/forms';
import { Icon } from '@namespace/icons2';
import { CURRENCY_TYPE } from '@namespace/payments-sw';
import {
  useManageCurrencies,
  useRampFiatSelectedCurrency,
  useRampSelectedCurrency
} from '../../hooks';
import { CurrencyPopup } from './components/CurrencyPopup';
import { SelectController } from './components/SelectController';

import styles from './index.module.css';

export const CurrencySelect = ({
  currencyComponentName: name = '',
  availablePaymentsList = [],
  paymentType,
  setCurrentCurrency,
  onChange = () => {},
  ...props
}) => {
  const isCrypto = name === CURRENCY_TYPE.CRYPTO;
  const useRampHook = isCrypto
    ? useRampSelectedCurrency
    : useRampFiatSelectedCurrency;
  const { selectedCurrency, selectCurrency } = useRampHook({
    isCrypto,
    paymentType
  });

  const { isDesktop } = useDeviceStore();
  const selectRef = useRef(null);
  const popupRef = useRef(null);

  const [isOpenPopup, setIsOpenPopup] = useState(false);

  useEffect(() => {
    if (isOpenPopup && !isDesktop) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpenPopup, isDesktop]);

  const { fiatCurrencies, cryptoCurrencies, searchTerm, setSearchTerm } =
    useManageCurrencies(isCrypto, availablePaymentsList);

  const handleDisplayPopup = () => {
    if (isOpenPopup && searchTerm) {
      setSearchTerm('');
    }

    setIsOpenPopup(!isOpenPopup);
  };

  const handleSelectCurrency = useCallback(
    (currency) => {
      onChange(currency);
      selectCurrency(currency);
      setSearchTerm('');
    },
    [setSearchTerm, selectCurrency, onChange]
  );

  const hidePopup = useCallback(() => {
    setSearchTerm('');
    setIsOpenPopup(false);
  }, []);

  useOnClickOutside(hidePopup, popupRef, selectRef);

  return (
    <Control
      id={name}
      classNames={{
        wrapperClassName: styles.currencyWrapper
      }}
      data-role={`${isCrypto ? 'sell' : 'buy'}-crypto-${name}-currency-select`}
    >
      <SelectController
        name={name}
        id={name}
        render={() => {
          return (
            <Box
              className={styles.currencyContainer}
              align="center"
              ref={selectRef}
              {...props}
            >
              <Box
                onClick={handleDisplayPopup}
                align="center"
                className={styles.currencyDisplay}
              >
                <Box gap="s" align="center">
                  {selectedCurrency && (
                    <img
                      width="16px"
                      height="16px"
                      className={styles.img}
                      alt={selectedCurrency}
                      src={`/minio/currencies/${isCrypto ? 'wallets' : 'fiatCurrencies'}/${selectedCurrency}.svg`}
                    />
                  )}
                  <AText
                    size="m"
                    color="input_txt"
                    className={styles.currencyText}
                  >
                    {selectedCurrency}
                  </AText>
                </Box>
                <Box align="center" className={styles.icon}>
                  <Icon
                    size="s"
                    name={`icons/general/${isOpenPopup ? 'up' : 'down'}`}
                    color="input_txt"
                    data-role="currency-dropdown-icon"
                  />
                </Box>
              </Box>
              <CurrencyPopup
                isOpen={isOpenPopup}
                containerRef={popupRef}
                handleDisplayPopup={handleDisplayPopup}
                onClose={hidePopup}
                selectCurrency={handleSelectCurrency}
                currency={selectedCurrency}
                isCrypto={isCrypto}
                currencies={isCrypto ? cryptoCurrencies : fiatCurrencies}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                customScreenPopupClass={styles.customScreenPopupClass}
              />
            </Box>
          );
        }}
      />
    </Control>
  );
};
