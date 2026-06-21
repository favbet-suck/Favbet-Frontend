import { isNull } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

type Wallet = {
  deposit?: number;
  currency?: string;
  baseBalance?: number;
  bonusBalance?: number | null;
  [key: string]: unknown;
};

const Balance = () => {
  const { t, c } = useI18n();
  const {
    deposit = 0,
    currency = '',
    baseBalance = 0,
    bonusBalance = null
  }: Wallet = useActiveWalletFields([
    'deposit',
    'currency',
    'baseBalance',
    'bonusBalance'
  ]);

  return (
    <Box
      data-role="profile-menu-balance"
      justify="between"
      className={styles.balanceBlock}
    >
      <Box direction="column">
        <AText
          breed="R"
          size="m"
          color="po_txt_color_1"
          className={styles.balanceText}
          data-role="profile-menu-balance-title"
        >
          {t('web.personalaccountmenu.balance.title', 'Balance')}
        </AText>
        {!isNull(bonusBalance) && (
          <span className={styles.balance}>
            <Amount
              amount={`${c.formatCurrency(deposit)} ${currency}`}
              additionalFormatting={true}
              noFormattedAmount={deposit}
              currentAmountBreed="BU"
              currentCurrencyBreed="BU"
              currentAmountSize="m"
              currentAmountColor="po_txt_color_1"
              data-role="profile-menu-balance-amount"
            />
          </span>
        )}
      </Box>
      <Box align="end" direction="column">
        <Box align="center">
          {!isNull(bonusBalance) && (
            <AText
              breed="R"
              size="m"
              color="po_txt_color_3"
              align="right"
              className={styles.balanceText}
              data-role="profile-menu-balance-payout"
            >
              {t('web.personalaccountmenu.realbalance.title', 'Payout}')}
            </AText>
          )}

          <span className={styles.balance}>
            <Amount
              amount={`${c.formatCurrency(baseBalance)} ${currency}`}
              additionalFormatting={true}
              noFormattedAmount={deposit}
              currentAmountBreed="BU"
              currentCurrencyBreed="BU"
              currentAmountSize="m"
              currentAmountColor="po_txt_color_1"
              data-role="profile-menu-payout-amount"
            />
          </span>
        </Box>
        {!isNull(bonusBalance) && (
          <Box align="center">
            <AText
              breed="R"
              size="m"
              color="po_txt_color_3"
              align="right"
              className={styles.balanceText}
              data-role="profile-menu-balance-bonus"
            >
              {t('web.personalaccountmenu.bonusbalance.title', 'Bonus')}
            </AText>
            <span className={styles.balance}>
              <Amount
                amount={`${c.formatCurrency(bonusBalance ?? 0)} ${currency}`}
                additionalFormatting={true}
                noFormattedAmount={deposit}
                currentAmountBreed="BU"
                currentCurrencyBreed="BU"
                currentAmountSize="m"
                currentAmountColor="po_txt_color_1"
                data-role="profile-menu-balance-bonus-amount"
              />
            </span>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Balance;
