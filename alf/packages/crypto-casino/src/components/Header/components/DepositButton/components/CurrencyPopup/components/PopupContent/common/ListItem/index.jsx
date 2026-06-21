import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useCryptoAmountFormatter } from '@namespace/common';
import { usePrevious } from '@namespace/helpers';
import { useFiatExchange, WALLET_TYPE } from '@namespace/user';
import { useBettingCurrency, userActions } from '@namespace/user/src/store';
import { TABS } from '../../../../constants';

import styles from './index.module.css';

const { SET_WALLET_CURRENCY, SET_FIAT_CURRENCY } = userActions;

const actionsMap = {
  wallets: SET_WALLET_CURRENCY,
  fiatCurrencies: SET_FIAT_CURRENCY
};

const walletTypeMap = {
  wallets: WALLET_TYPE.CRYPTO,
  fiatCurrencies: WALLET_TYPE.FIAT
};

const handleImageError = (e) => {
  e.target.src = `/minio/currencies/default-icon.svg`;
};

export const ListItem = ({ item, currency, activeTab, onClose, onChange }) => {
  const { cryptoFormatter } = useCryptoAmountFormatter();

  const bettingCurrency = useBettingCurrency();
  const { convertToFiat } = useFiatExchange();
  const prevCurrency = usePrevious(currency);

  const handleChangeCurrency = useCallback(async () => {
    const currencyAction = actionsMap[activeTab];
    const walletType = walletTypeMap[activeTab];

    if (currencyAction && walletType) {
      await currencyAction({
        currency: item.currency,
        walletType
      });
      onChange(item.currency, prevCurrency ?? currency);
      onClose();
    }
  }, [activeTab, item.currency, onClose, prevCurrency]);

  return (
    <Box
      className={clsx([
        styles.itemWrapper,
        currency === item.currency && styles.activeCurrency
      ])}
      key={item.currency}
      gap="m"
      justify="between"
      {...(currency !== item.currency
        ? {
            onClick: handleChangeCurrency
          }
        : {})}
    >
      <Box align="center" gap="s">
        <img
          width="24px"
          height="24px"
          className={styles.img}
          alt={item.currency}
          src={`/minio/currencies/wallets/${item.currency}.svg`}
          onError={handleImageError}
        />
        {item.currency && (
          <AText breed="R" size="m" color="input_dropdown_txt_1">
            {item.currency}
          </AText>
        )}
        {item.name && (
          <AText breed="R" size="m" color="po_txt_color_3">
            {`(${item.name})`}
          </AText>
        )}
      </Box>
      {activeTab === TABS.WALLETS && (
        <Box direction="column" gap="xxs" align="end">
          <Box gap="xs">
            <AText breed="B" size="s" color="po_txt_color_1">
              {convertToFiat(item.balance, item.currency) || '0.00'}
            </AText>
            <AText breed="B" size="s" color="po_txt_color_1">
              {bettingCurrency}
            </AText>
          </Box>
          <AText breed="R" size="xs" color="po_txt_color_3">
            {cryptoFormatter(item.balance)}
          </AText>
        </Box>
      )}
    </Box>
  );
};
