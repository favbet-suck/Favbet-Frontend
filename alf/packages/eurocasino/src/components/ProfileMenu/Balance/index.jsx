import clsx from 'clsx';
import { isNull } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

const Balance = () => {
  const { t, c } = useI18n();
  const {
    currency = '',
    baseBalance,
    bonusBalance
  } = useActiveWalletFields(['currency', 'baseBalance', 'bonusBalance']);

  return (
    <Box justify="center" className={styles.general} gap="m">
      <Box
        direction="column"
        align="start"
        className={clsx(
          styles.baseBalanceBlock,
          !isNull(bonusBalance) && styles.baseBalanceBlockWithBonusMoney
        )}
      >
        <AText
          breed="R"
          size="m"
          color="po_txt_color_1"
          align="left"
          className={styles.balanceText}
        >
          {t('web.personalaccountmenu.realbalance.title', 'Payout}')}
        </AText>
        <Box top="xs" />
        <AText breed="B" size="xl" color="po_txt_color_1" align="right">
          <span className={styles.balance}>
            {c.formatCurrency(baseBalance)}
          </span>
          {` ${c.formatCurrencySymbol(currency)}`}
        </AText>
      </Box>
      {!isNull(bonusBalance) && (
        <Box
          className={styles.bonusBalanceBlock}
          direction="column"
          align="start"
        >
          <AText
            breed="R"
            size="m"
            color="po_txt_color_1"
            align="left"
            className={styles.balanceText}
          >
            {t('web.personalaccountmenu.bonusbalance.title', 'Bonus')}
          </AText>
          <Box top="xs" />
          <AText breed="B" size="xl" color="po_txt_color_1" align="left">
            <span className={styles.balance}>
              {c.formatCurrency(bonusBalance)}
            </span>
            {` ${c.formatCurrencySymbol(currency)}`}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export default Balance;
