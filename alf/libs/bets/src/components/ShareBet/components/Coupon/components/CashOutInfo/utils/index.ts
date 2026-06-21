import { BET_RESULT_STATUS } from '../../../../../../../constants';

const { UNDEFINED } = BET_RESULT_STATUS;

type FormatPayoutAmountProps = {
  cardResult: string;
  cardSumWin: string;
  cardSumOut: string;
  cardCurrency: string;
};

export const formatPayoutAmount = ({
  cardResult,
  cardSumWin,
  cardSumOut,
  cardCurrency
}: FormatPayoutAmountProps) => {
  const amount = cardResult === UNDEFINED ? cardSumWin : cardSumOut;

  if (amount === '—') {
    return formatCurrency(cardCurrency);
  }

  const payout = parseFloat(amount);

  if (!payout) {
    return formatCurrency(cardCurrency);
  }

  return formatCurrency(cardCurrency, payout.toFixed(2));
};

const formatCurrency = (currency: string, amount: string = '00.00') => {
  return `${amount} ${currency}`;
};
