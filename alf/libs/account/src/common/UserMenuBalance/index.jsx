import clsx from 'clsx';
import { isNil } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

const AmountComponent = ({
  amount,
  isUserMenu,
  'data-role': dataRole,
  noFormattedAmount
}) => (
  <Amount
    amount={amount}
    noFormattedAmount={noFormattedAmount}
    currentAmountSize={isUserMenu ? 'm' : 'l'}
    additionalFormatting={true}
    currentCurrencyBreed="B"
    currentAmountBreed="B"
    convertedAmountBreed="B"
    convertedCurrencyBreed="B"
    data-role={dataRole}
  />
);

const UserMenuBalance = ({
  isUserMenu = false,
  isTitlePrimary = true,
  showCurrency = true,
  showRightBalanceColumn = true
}) => {
  const { t, c } = useI18n();
  const {
    deposit = 0,
    currency = '',
    baseBalance,
    bonusBalance
  } = useActiveWalletFields([
    'deposit',
    'currency',
    'baseBalance',
    'bonusBalance'
  ]);

  const normalizedCurrency = showCurrency ? currency : null;

  return (
    <Box
      data-role="user-menu-balance"
      direction={isUserMenu ? 'row' : 'column'}
      justify={isUserMenu ? 'between' : 'center'}
      align="center"
      flex="1"
    >
      <Box
        margin="xs"
        direction="column"
        align={isUserMenu ? 'start' : 'center'}
      >
        <AText
          breed={isTitlePrimary ? 'B' : 'R'}
          size={isTitlePrimary ? 'm' : 's'}
          color={isTitlePrimary ? 'po_txt_color_1' : 'po_txt_color_3'}
          style={{ marginBottom: isUserMenu ? '6px' : '4px' }}
          data-role="personal-office-menu-balance-title"
        >
          {t('personalOffice.userInfo.balance')}
        </AText>
        <AmountComponent
          amount={`${c.formatCurrency(Number(deposit))} ${normalizedCurrency}`}
          noFormattedAmount={Number(deposit)}
          isUserMenu={isUserMenu}
          data-role="personal-office-menu-balance-amount"
        />
      </Box>
      {showRightBalanceColumn && !isNil(bonusBalance) && (
        <Box direction="column" align={isUserMenu ? 'end' : 'center'}>
          <Box
            margin="xs"
            direction={isUserMenu ? 'row' : 'column'}
            align="center"
          >
            <AText
              data-role="personal-office-menu-real-balance-title"
              breed="R"
              size={isUserMenu ? 's' : 'm'}
              color="po_txt_color_3"
              className={clsx([
                styles.textTitle,
                isUserMenu && styles.userMenuTitle
              ])}
            >
              {t('personalOffice.userInfo.balance.payout')}
            </AText>
            <AmountComponent
              amount={`${c.formatCurrency(Number(baseBalance))} ${normalizedCurrency}`}
              isUserMenu={isUserMenu}
              data-role="personal-office-menu-real-amount"
            />
          </Box>
          <Box
            margin="xs"
            direction={isUserMenu ? 'row' : 'column'}
            align="center"
          >
            <AText
              data-role="personal-office-menu-bonus-balance-title"
              breed="R"
              size={isUserMenu ? 's' : 'm'}
              color="po_txt_color_3"
              className={clsx([
                styles.textTitle,
                isUserMenu && styles.userMenuTitle
              ])}
            >
              {t('personalOffice.userInfo.balance.bonus')}
            </AText>
            <AmountComponent
              amount={`${c.formatCurrency(Number(bonusBalance))} ${normalizedCurrency}`}
              isUserMenu={isUserMenu}
              data-role="personal-office-menu-bonus-amount"
            />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default UserMenuBalance;
