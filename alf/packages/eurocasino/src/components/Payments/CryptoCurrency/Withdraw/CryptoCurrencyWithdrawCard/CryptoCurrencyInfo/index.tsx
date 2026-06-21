import { FC } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import CurrencyName from '../CurrencyName';

import styles from './index.module.css';

export type Currency = {
  fiatCurrency: string;
  maxWithdraw: number;
  minWithdraw: number;
  symbol: string;
  tagRequired: boolean;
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
  const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
  const { t } = useI18n();
  const { fiatCurrency, symbol, minWithdraw, maxWithdraw } = currency;
  const minAmount = minWithdraw ? `${minWithdraw} ${fiatCurrency}` : '-';
  const maxAmount = maxWithdraw ? `${maxWithdraw} ${fiatCurrency}` : '-';

  return (
    <Box
      justify="between"
      padding={isDesktop ? 'm m s' : 's'}
      className={className}
      onClick={onClick}
    >
      <CurrencyName symbol={symbol} className={styles.walletName} />
      <Box className={styles.withdrawAmountWrapper} direction="column">
        <Box direction="column" className={styles.withdrawAmount}>
          <Box className={styles.label}>
            {`${t('balance.crypto.currency.info.minAmount')}:`}
          </Box>
          <Box className={styles.value}>{minAmount}</Box>
        </Box>
        <Box direction="column" className={styles.withdrawAmount}>
          <Box className={styles.label}>
            {`${t('balance.crypto.currency.info.maxAmount')}:`}
          </Box>
          <Box className={styles.value}>{maxAmount}</Box>
        </Box>
      </Box>
      {isDesktop && (
        <Box align="center" justify="center">
          <Icon
            name={`icons/general/nav/${active ? 'arrow-up' : 'arrow-down'}`}
            color="po_txt_color_1"
            size="s"
            onClick={onClick}
          />
        </Box>
      )}
    </Box>
  );
};

export default CryptoCurrencyInfo;
