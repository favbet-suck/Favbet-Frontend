type TriggerCurrency = {
  currency: string;
  maxDeposit: number | null | undefined;
  minDeposit: number | null | undefined;
};

type BonusWithTriggerSettings = {
  triggerSettings?: {
    currencies?: TriggerCurrency[];
  } | null;
};

export const getDepositRangeForCurrency = (
  bonus: BonusWithTriggerSettings,
  currency: string
) => {
  const { currencies } = bonus.triggerSettings || {};

  const currencyObject = currencies?.find(
    ({ currency: itemCurrency }) => itemCurrency === currency
  );

  const minDeposit = currencyObject?.minDeposit ?? 0;
  const maxDeposit = currencyObject?.maxDeposit ?? 0;

  return { minDeposit, maxDeposit };
};
