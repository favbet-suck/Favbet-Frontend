import { useOtherSettings } from '@namespace/cms';
import { getRoundedValueByRules } from '@namespace/helpers';

type DepositAmountConfig = {
  predefinedDepositAmount: Record<string, number>;
};

export const useDefaultFiatAmount = (
  currency: string,
  ratesByEUR: Record<string, string>
) => {
  const { predefinedDepositAmount: fiatRates }: DepositAmountConfig =
    useOtherSettings();

  if (fiatRates?.[currency]) {
    return fiatRates?.[currency];
  }

  const predefinedAmountInEUR = Number(fiatRates?.EUR || '');
  const rate = ratesByEUR && currency && Number(ratesByEUR[currency]);

  if (predefinedAmountInEUR && rate) {
    const raw = predefinedAmountInEUR * rate;
    const rounded = getRoundedValueByRules(raw);

    return rounded.toString();
  }

  return '';
};
