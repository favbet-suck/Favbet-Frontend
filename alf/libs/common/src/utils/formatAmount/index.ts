type FormatAmountConfig = {
  amountMaxFactor?: number;
  amountMinFactor?: number;
  local?: string;
};

type FormatAmountInput = number | string | null | undefined;

export const formatAmount = (
  amount: FormatAmountInput,
  config: FormatAmountConfig = {}
): FormatAmountInput | string => {
  const { amountMaxFactor = 2, amountMinFactor = 2, local = 'en-US' } = config;

  const numericAmount = Number(amount);
  if (
    amount === null ||
    amount === undefined ||
    amount === '' ||
    Number.isNaN(numericAmount)
  ) {
    return amount;
  }

  return new Intl.NumberFormat(local, {
    minimumFractionDigits: amountMinFactor,
    maximumFractionDigits: amountMaxFactor
  }).format(numericAmount);
};
