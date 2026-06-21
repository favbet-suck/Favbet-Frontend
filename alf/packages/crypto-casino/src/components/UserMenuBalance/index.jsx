import { AText, Box } from '@alf/uikit';
import {
  useCryptoAmountFormatter,
  useFiatAmountFormatter
} from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useFiatExchange } from '@namespace/user';
import {
  useBettingCurrency,
  useCryptoWallets,
  useWalletCurrency
} from '@namespace/user/src/store';

import styles from './index.module.css';

export const UserMenuBalance = ({ isUserMenu = false }) => {
  const { t } = useI18n();
  const { cryptoFormatter } = useCryptoAmountFormatter();
  const bettingCurrency = useBettingCurrency();
  const walletCurrency = useWalletCurrency();

  const { convertToFiat } = useFiatExchange();
  const { baseBalance, bonusBalance } = useCryptoWallets();
  const fiatBalance = convertToFiat(baseBalance, walletCurrency);
  const fiatBonusBalance = convertToFiat(bonusBalance, walletCurrency);
  const { fiatFormatter } = useFiatAmountFormatter();

  return (
    <Box
      direction={isUserMenu ? 'row' : 'column'}
      justify={isUserMenu ? 'between' : 'center'}
      flex="1"
      className={styles.wrapper}
    >
      <Box flex="1" direction="column" className={styles.balanceBlockWrapper}>
        <AText
          breed="B"
          size="m"
          color="po_txt_color_1"
          data-role="personal-office-menu-balance-title"
          className={styles.balanceTitle}
        >
          {t('personalOffice.userInfo.balance')}
        </AText>
        <Box gap="xs">
          <AText
            size="xl"
            breed="B"
            data-role="personal-office-menu-balance-amount"
          >
            {fiatFormatter(fiatBalance)}
          </AText>
          <AText
            size="xl"
            breed="B"
            data-role="personal-office-menu-balance-amount"
          >
            {bettingCurrency}
          </AText>
        </Box>
        <Box gap="xs">
          <AText size="s" color="po_txt_color_3" breed="R">
            {cryptoFormatter(Number(baseBalance))}
          </AText>
          <AText size="s" color="po_txt_color_3" breed="R">
            {walletCurrency}
          </AText>
        </Box>
      </Box>
      <Box flex="1" direction="column" className={styles.balanceBlockWrapper}>
        <AText breed="R" color="po_txt_color_3" className={styles.balanceTitle}>
          {t('personalOffice.userInfo.balance.bonus')}
        </AText>
        <Box gap="xs">
          <AText
            size="xl"
            breed="B"
            data-role="personal-office-menu-balance-amount"
          >
            {fiatFormatter(fiatBonusBalance)}
          </AText>
          <AText
            size="xl"
            breed="B"
            data-role="personal-office-menu-balance-amount"
          >
            {bettingCurrency}
          </AText>
        </Box>
        <Box gap="xs">
          <AText size="s" color="po_txt_color_3" breed="R">
            {cryptoFormatter(Number(bonusBalance))}
          </AText>
          <AText size="s" color="po_txt_color_3" breed="R">
            {walletCurrency}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
