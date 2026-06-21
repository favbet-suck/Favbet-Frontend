export const getDepositRangeForCurrency = (bonus, currency) => {
  const { currencies } = bonus.triggerSettings || {};

  const currencyObject = currencies?.find(
    ({ currency: itemCurrency }) => itemCurrency === currency
  );

  const { minDeposit, maxDeposit } = currencyObject || {};
  return { minDeposit, maxDeposit };
};
