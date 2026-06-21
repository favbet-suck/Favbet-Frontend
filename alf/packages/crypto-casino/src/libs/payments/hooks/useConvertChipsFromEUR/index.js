import { useCallback } from 'react';
import {
  formatCompactAmount,
  getRoundedValueByRules
} from '@namespace/helpers';

export const useConvertChipsFromEUR = ({ currency, ratesByEUR }) => {
  const getConvertChips = useCallback(
    (chips) => {
      const rate = ratesByEUR && currency && Number(ratesByEUR[currency]);

      if (!chips || !rate) {
        return { value: 0, label: '0' };
      }

      const raw = chips * rate;
      const rounded = getRoundedValueByRules(raw);
      const label = formatCompactAmount(rounded);

      return {
        value: rounded,
        label
      };
    },
    [currency, ratesByEUR]
  );

  return {
    getConvertChips
  };
};
