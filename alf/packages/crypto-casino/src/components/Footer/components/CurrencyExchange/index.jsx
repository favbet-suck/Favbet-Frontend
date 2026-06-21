import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useFiatExchange } from '@namespace/user';
import { useUserOptions } from '@namespace/user/src/store';

import styles from './index.module.css';

export const CurrencyExchange = () => {
  const { c } = useI18n();

  const { walletCurrency = 'BTC', bettingCurrency = 'USD' } = useUserOptions([
    'walletCurrency',
    'bettingCurrency'
  ]);
  const { convertToFiat } = useFiatExchange();
  const fiatExchange = convertToFiat(1, walletCurrency);

  return (
    <Box gap="s" className={styles.wrapper} align="center">
      <img
        width="16"
        height="16"
        alt={walletCurrency}
        src={`/minio/currencies/wallets/${walletCurrency}.svg`}
      />
      <AText color="txt_color_2" className={styles.exchangeText}>
        {/* need to refactor to new logic with amount */}
        {`1 ${walletCurrency} = ${c.formatCurrency(
          fiatExchange
        )} ${bettingCurrency}`}
      </AText>
    </Box>
  );
};
