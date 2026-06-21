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
    <Box justify="center" className={styles.general}>
      <Box
        direction="column"
        className={clsx(
          styles.baseBalanceBlock,
          !isNull(bonusBalance) && styles.baseBalanceBlockWithBonusMoney
        )}
      >
        <AText
          breed="R"
          size="m"
          color="po_txt_color_3"
          align="right"
          className={styles.balanceText}
        >
          {t('web.personalaccountmenu.realbalance.title', 'Payout}')}
        </AText>
        <Box top="xs" />
        <AText breed="B" size="m" color="po_txt_color_1" align="right">
          <span className={styles.balance}>
            {c.formatCurrency(baseBalance)}
          </span>
          {` ${currency}`}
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
            color="po_txt_color_3"
            align="left"
            className={styles.balanceText}
          >
            {t('web.personalaccountmenu.bonusbalance.title', 'Bonus')}
          </AText>
          <Box top="xs" />
          <AText breed="B" size="m" color="po_txt_color_1" align="left">
            <span className={styles.balance}>
              {c.formatCurrency(bonusBalance)}
            </span>
            {` ${currency}`}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export default Balance;
