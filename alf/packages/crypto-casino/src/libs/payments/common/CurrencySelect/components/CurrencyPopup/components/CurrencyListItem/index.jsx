import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const CurrencyListItem = ({
  item,
  selectCurrency,
  currency,
  onClose,
  isCrypto,
  ...props
}) => {
  const itemCurrency = item.currencyCode || item.currency;
  const handleChangeCurrency = () => {
    if (currency !== itemCurrency) {
      selectCurrency(itemCurrency);
    }
    onClose();
  };
  return (
    <Box
      className={clsx([
        styles.itemWrapper,
        currency === itemCurrency && styles.activeCurrency
      ])}
      key={itemCurrency}
      gap="m"
      justify="between"
      onClick={handleChangeCurrency}
      {...props}
    >
      <Box align="center" gap="s">
        {itemCurrency && (
          <img
            w="24px"
            h="24px"
            alt={itemCurrency}
            src={`/minio/currencies/${isCrypto ? 'wallets' : 'fiatCurrencies'}/${itemCurrency}.svg`}
          />
        )}
        {itemCurrency && (
          <AText breed="R" size="m" color="input_dropdown_txt_1">
            {isCrypto ? item.currencyCodeText : itemCurrency}
          </AText>
        )}
        {item.name && (
          <AText breed="R" size="m" color="po_txt_color_3">
            {`(${item.name})`}
          </AText>
        )}
      </Box>
    </Box>
  );
};
