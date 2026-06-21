import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { AmountComponentProps, BetInfoProps } from '../types';

import styles from './index.module.css';

const amountConfig = {
  currentAmountSize: 'm',
  currentAmountBreed: 'B',
  convertedAmountBreed: 'B',
  convertedCurrencyBreed: 'B',
  currentCurrencyBreed: 'B',
  convertedAmountSize: 'm',
  currentAmountColor: 'betslip_txt_color_5',
  convertedAmountColor: 'betslip_txt_color_4',
  className: styles.amountWrapperClassName
};

const AmountComponent = ({
  amount,
  noFormattedAmount,
  'data-role': dataRole,
  cryptoSum,
  cryptoCurrency,
  cryptoRate,
  cardSumWin,
  cardResult = 'win'
}: AmountComponentProps) => {
  const { BetAmount } = useThemeComponents();

  if (BetAmount) {
    return (
      <BetAmount
        data-role={dataRole}
        cryptoSum={cryptoSum}
        cardSumWin={cardSumWin}
        cryptoCurrency={cryptoCurrency}
        cryptoRate={cryptoRate}
        config={amountConfig}
        cardResult={cardResult}
      />
    );
  }

  return (
    <Amount
      amount={amount}
      noFormattedAmount={noFormattedAmount}
      {...amountConfig}
    />
  );
};

export const BetInfo = ({
  cardSumIn,
  cardSumWin,
  result,
  resultKey,
  cardCurrency,
  cryptoSum,
  cryptoCurrency,
  cryptoRate,
  cardResult
}: BetInfoProps) => {
  const { t, c } = useI18n();

  const betInfoData = [
    {
      name: t('betslip.confirmed.stake'),
      value: (
        <AmountComponent
          amount={`${c.formatCurrency(Number(cardSumIn))} ${cardCurrency}`}
          noFormattedAmount={Number(cardSumIn)}
          data-role="bets-settled-stake"
          cryptoSum={cryptoSum}
          cryptoCurrency={cryptoCurrency}
        />
      )
    },
    {
      name: t(`mybets.bet.${resultKey}`),
      value: (
        <AmountComponent
          amount={`${c.formatCurrency(Number(result))} ${cardCurrency}`}
          noFormattedAmount={Number(result)}
          data-role="bets-settled-return"
          cryptoSum={cryptoSum}
          cardSumWin={cardSumWin}
          cryptoCurrency={cryptoCurrency}
          cryptoRate={cryptoRate}
          cardResult={cardResult}
        />
      )
    }
  ];

  return (
    <Box padding="s 0" className={styles.container}>
      {betInfoData.map(({ name, value }) => (
        <Box
          key={name}
          direction="column"
          align="center"
          justify="center"
          className={styles.col}
          data-role="bet-info-wrapper"
        >
          <Box margin="0 0 xs 0">
            <AText
              data-role="bets-info-title"
              size="xs"
              breed="RU"
              color="betslip_txt_color_4"
            >
              {name}
            </AText>
          </Box>
          <AText
            data-role="bets-info-amount"
            size="m"
            breed="B"
            color="betslip_txt_color_5"
          >
            {value}
          </AText>
        </Box>
      ))}
    </Box>
  );
};
