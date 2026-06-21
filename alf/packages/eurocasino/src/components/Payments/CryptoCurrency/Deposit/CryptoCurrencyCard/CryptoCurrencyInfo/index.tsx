import { FC } from 'react';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import CurrencyName from '../CurrencyName';

import styles from './index.module.css';

type Currency = {
  symbol: string;
  minDeposit: string;
};

type CryptoCurrencyInfoProps = {
  currency: Currency;
  active: boolean;
  onClick: () => void;
  className?: string;
};

const CryptoCurrencyInfo: FC<CryptoCurrencyInfoProps> = ({
  currency,
  active,
  onClick,
  className = ''
}) => {
  const { t } = useI18n();
  const { symbol, minDeposit } = currency;
  const minAmount = minDeposit ? `${minDeposit} ${symbol}` : '-';

  return (
    <Box
      justify="between"
      padding="m m s"
      className={className}
      onClick={onClick}
    >
      <CurrencyName symbol={symbol} className={styles.walletName} />
      <Box direction="column" className={styles.limitContainer}>
        <Box className={styles.label}>
          {`${t('balance.crypto.currency.info.minAmount')}:`}
        </Box>
        <Box className={styles.value}>{minAmount}</Box>
      </Box>
      <Box align="center" justify="center">
        <Icon
          name={`icons/general/nav/${active ? 'arrow-up' : 'arrow-down'}`}
          color="po_txt_color_1"
          size="s"
          onClick={onClick}
        />
      </Box>
    </Box>
  );
};

export default CryptoCurrencyInfo;
