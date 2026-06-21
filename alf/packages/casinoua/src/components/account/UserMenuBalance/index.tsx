import clsx from 'clsx';
import { isNull } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

type AmountComponentProps = {
  amount: string;
  'data-role': string;
  noFormattedAmount?: number;
};

const AmountComponent: React.FC<AmountComponentProps> = ({
  amount,
  'data-role': dataRole,
  noFormattedAmount
}) => (
  <Amount
    amount={amount}
    noFormattedAmount={noFormattedAmount}
    currentAmountSize="m"
    additionalFormatting={true}
    currentCurrencyBreed="B"
    currentAmountBreed="B"
    convertedAmountBreed="B"
    convertedCurrencyBreed="B"
    data-role={dataRole}
  />
);

export const UserMenuBalance = () => {
  const { t, c } = useI18n();
  const {
    currency = '',
    baseBalance,
    bonusBalance
  } = useActiveWalletFields(['currency', 'baseBalance', 'bonusBalance']);

  return (
    <Box direction="row" justify="center" align="center" flex="1">
      <Box
        direction="column"
        align="end"
        className={clsx(
          styles.balanceBlockWrapperClassName,
          !isNull(bonusBalance) &&
            styles.balanceBlockWrapperClassNameWithBonusBalance
        )}
      >
        <AText
          breed="R"
          size="m"
          color="po_txt_color_3"
          style={{ marginBottom: '4px' }}
          data-role="personal-office-menu-balance-title"
        >
          {t('web.personalaccountmenu.realbalance.title', 'Payout}')}
        </AText>
        <AmountComponent
          amount={`${c.formatCurrency(Number(baseBalance))} ${currency}`}
          noFormattedAmount={Number(baseBalance)}
          data-role="personal-office-menu-balance-amount"
        />
      </Box>
      {!isNull(bonusBalance) && (
        <Box direction="column" align="center">
          <Box
            margin="xs"
            direction="column"
            align="start"
            className={styles.bonusBalanceBlockWrapperClassName}
          >
            <AText
              breed="R"
              size="m"
              color="po_txt_color_3"
              className={clsx([styles.textTitle])}
            >
              {t('web.personalaccountmenu.bonusbalance.title', 'Bonus')}
            </AText>
            <AmountComponent
              amount={`${c.formatCurrency(Number(bonusBalance))} ${currency}`}
              data-role="personal-office-menu-bonus-amount"
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};
