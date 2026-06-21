export const formatPayout = (payout: string, cardCurrency: string) =>
  payout ? `${Number(payout)} ${cardCurrency}` : `0.00 ${cardCurrency}`;
