import { cloneDeep, get, set } from 'lodash-es';
import { CrmFundsBonusType, NormalizedBsBonusType } from '../../types';
import { convertCurrencyByRates } from '../convertCurrencyByRates';

export const convertBonusFields = ({
  bonus,
  currency,
  rates,
  fieldsToConvert
}: {
  bonus: NormalizedBsBonusType | CrmFundsBonusType;
  currency?: string;
  rates?: Record<string, number>;
  fieldsToConvert?: string[];
}) => {
  const isSingleCurrencyBonus = !!bonus.singleCurrency;

  const conversionCurrency = (bonus.triggeredCurrency as string) || currency;

  const convertedBonus =
    fieldsToConvert && rates && conversionCurrency && isSingleCurrencyBonus
      ? fieldsToConvert.reduce(
          (acc, field) => {
            const fieldValue = get(bonus, field);

            if (typeof fieldValue !== 'number') {
              return acc;
            }

            const converted = convertCurrencyByRates(
              fieldValue,
              conversionCurrency,
              rates
            );
            return set(acc, field, converted);
          },
          { ...cloneDeep(bonus), currency: conversionCurrency }
        )
      : bonus;

  return convertedBonus;
};
