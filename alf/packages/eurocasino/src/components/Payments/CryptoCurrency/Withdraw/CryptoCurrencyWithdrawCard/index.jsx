import { useMemo } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import Form from './CryptoCurrencyForm';
import CryptoCurrencyInfo from './CryptoCurrencyInfo';
import TokenForm from './CryptoCurrencyTokenForm';

import styles from './index.module.css';

export const CryptoCurrencyWithdrawCard = ({
  currency,
  handleExpand,
  active,
  onWithdraw,
  limits = {},
  fiatCurrency,
  onAddToken,
  isTokenFlow,
  ...props
}) => {
  const { isDesktop } = useDeviceStore();
  const { min: minWithdraw, max: maxWithdraw, tagRequired } = limits;

  const currencyInfo = useMemo(
    () => ({
      symbol: currency,
      fiatCurrency,
      minWithdraw: +minWithdraw?.toFixed(3),
      maxWithdraw: +maxWithdraw?.toFixed(3),
      tagRequired
    }),
    [currency, fiatCurrency, minWithdraw, maxWithdraw, tagRequired]
  );

  const FormComponent = isTokenFlow ? TokenForm : Form;

  return (
    <Box direction="column" className={styles.cardWrapper}>
      <CryptoCurrencyInfo
        currency={currencyInfo}
        active={active}
        onClick={handleExpand}
        className={styles.walletInfo}
      />
      {active && (
        <FormComponent
          currency={currencyInfo}
          onWithdraw={onWithdraw}
          onAddToken={onAddToken}
          {...props}
        />
      )}
      {!isDesktop && (
        <Box align="center" justify="center" padding="xs">
          <Icon
            name={`icons/general/nav/${active ? 'arrow-up' : 'arrow-down'}`}
            color="po_txt_color_1"
            size="s"
            onClick={handleExpand}
          />
        </Box>
      )}
    </Box>
  );
};
