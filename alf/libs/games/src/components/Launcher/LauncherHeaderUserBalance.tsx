import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon as Icon2 } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useActiveWalletFields } from '@namespace/user/src/store';

const AmountComponent = ({
  amount,
  className,
  convertedAmountColor,
  noFormattedAmount
}: {
  amount: string | number;
  className?: string;
  convertedAmountColor?: string;
  noFormattedAmount?: number;
}) => (
  <Amount
    amount={amount}
    noFormattedAmount={noFormattedAmount}
    currentAmountColor="header_balance_txt"
    currentAmountBreed="B"
    currentCurrencyBreed="B"
    convertedAmountBreed="B"
    convertedCurrencyBreed="B"
    convertedAmountColor={convertedAmountColor}
    className={className}
    disabledSeparator={true}
    data-role="user-balance-header"
    additionalFormatting={true}
    currentAmountSize="m"
  />
);

export const LauncherHeaderUserBalance = () => {
  const { c } = useI18n();
  const { deposit = 0, currency = null } = useActiveWalletFields([
    'deposit',
    'currency'
  ]);
  const { push } = useHistory();
  const { wallets } = useGeneralRoutes();

  const handleClick = () => {
    logAction(LOG_ACTIONS.CASINO_CLICK_DEPOSIT_ON_MOBILE);

    push(wallets);
  };

  return (
    <Box
      align="center"
      onClick={handleClick}
      data-role="launcher-header-user-balance-wrapper"
    >
      <Box
        align="center"
        justify="start"
        data-role="launcher-header-user-balance-container"
      >
        <AText
          breed="BU"
          size="s"
          color="header_balance_txt"
          overflow="ellipsis"
          align="left"
          data-role="launcher-header-user-balance"
        >
          <AmountComponent
            amount={`${c.formatCurrency(deposit)} ${currency || ''}`}
            noFormattedAmount={deposit}
            convertedAmountColor="header_balance_txt"
          />
        </AText>
      </Box>
      <Box left="s" data-role="user-profile-icon-container">
        <Icon2
          size="m"
          color="accent_color_5"
          name="icons/user_menu/profile_mobile"
          data-role="user-profile-icon-container"
        />
      </Box>
    </Box>
  );
};
