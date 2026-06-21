import { isNull } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { WagerBonuses } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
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
    currentAmountSize="xl"
    additionalFormatting={true}
    currentCurrencyBreed="B"
    currentAmountBreed="B"
    convertedAmountBreed="B"
    currentAmountColor="po_txt_color_1"
    convertedAmountColor="po_txt_color_1"
    convertedCurrencyBreed="B"
    data-role={dataRole}
    currencyToSymbol={true}
  />
);

export const UserMenuBalance = () => {
  const { t, c } = useI18n();
  const { bonusBalance, baseBalance, currency } = useActiveWalletFields([
    'bonusBalance',
    'baseBalance',
    'currency'
  ]);
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  return (
    <Box direction="column" justify="start" gap="m">
      <Box direction="column" gap="s">
        <AText
          breed="R"
          size="m"
          color="po_txt_color_1"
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
        <Box direction="column">
          <Box direction="column" gap="s">
            <AText breed="R" size="m" color="po_txt_color_1">
              {t('web.personalaccountmenu.bonusbalance.title', 'Bonus')}
            </AText>
            <AmountComponent
              amount={`${c.formatCurrency(Number(bonusBalance))} ${currency}`}
              data-role="personal-office-menu-bonus-amount"
            />
          </Box>
        </Box>
      )}
      {isPreWagerBonusesEnabled && (
        <WagerBonuses
          classNames={{
            containerClassName: styles.containerClassName
          }}
          wagerBonusClassNames={{
            bonusName: styles.bonusName,
            wagerPercentage: styles.wagerPercentage,
            wagerOptions: styles.wagerOptions,
            wagerDescriptionWrapper: styles.wagerDescriptionWrapper
          }}
          progressBarClassNames={{
            progressBarContainerClassName: styles.progressBarContainerClassName
          }}
          displayMoreIcon="icons/general/up"
          displayLessIcon="icons/general/down"
          iconColor="header_balance_txt"
          wagerBonusProps={{
            progressBarProgressColor: 'accent_color_2',
            progressBarContainerColor: 'header_balance_txt',
            currencyToSymbol: true
          }}
        />
      )}
    </Box>
  );
};
