import { FC } from 'react';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import CurrencyName from '../CurrencyName';

import styles from './index.module.css';

type Currency = {
  symbol: string;
  minDeposit: string;
  fiatCurrency: string;
};
export type CryptoCurrencyInfoMobileProps = {
  currency: Currency;
  onClick: () => void;
  className?: string;
};

const CryptoCurrencyInfoMobile: FC<CryptoCurrencyInfoMobileProps> = ({
  currency,
  onClick,
  className = ''
}) => {
  const { t } = useI18n();
  const { symbol, minDeposit } = currency;
  const minAmount = minDeposit ? `${minDeposit} ${symbol}` : '-';
  return (
    <Box justify="between" padding="s" className={className} onClick={onClick}>
      <CurrencyName symbol={symbol} className={styles.walletName} />
      <Box direction="column" justify="center">
        <Box className={styles.label}>
          {`${t('balance.crypto.currency.info.minAmount')}:`}
        </Box>
        <Box className={styles.value}>{minAmount}</Box>
      </Box>
    </Box>
  );
};

export default CryptoCurrencyInfoMobile;
