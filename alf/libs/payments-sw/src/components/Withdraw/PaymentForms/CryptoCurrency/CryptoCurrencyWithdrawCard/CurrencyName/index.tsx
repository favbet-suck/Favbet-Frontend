import { FC } from 'react';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { PaymentIcon } from '../../../../../../common/PaymentIcon';

import styles from './index.module.css';

type CurrencyNameProps = {
  symbol: string;
  className?: string;
};

const CurrencyName: FC<CurrencyNameProps> = ({ symbol, className = '' }) => {
  const { t } = useI18n();

  return (
    <Box className={`${styles.nameWrap} ${className}`}>
      <Box className={styles.paymentIcon}>
        <PaymentIcon id={symbol} alt={symbol} />
      </Box>
      <Box className={styles.nameTxt}>
        {t(`balance.crypto.currency.name.${symbol}`)}
      </Box>
    </Box>
  );
};

export default CurrencyName;
