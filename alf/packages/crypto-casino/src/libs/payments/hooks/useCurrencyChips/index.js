import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { FIAT_IDS, PAYMENT_SERVICES } from '../../constants';
import { useConvertChipsFromEUR } from '../useConvertChipsFromEUR';

export const useCurrencyChips = ({ currency, maxAmount, ratesByEUR }) => {
  const { t, c } = useI18n();
  const { getConvertChips } = useConvertChipsFromEUR({ currency, ratesByEUR });

  const {
    payments: { amountChips = {} }
  } = useOtherSettings();

  const supportedChips = amountChips[currency] || {};
  const chipsEUR = amountChips[PAYMENT_SERVICES[FIAT_IDS.EUR]] || {};

  const { chips = [], isMaxAllowed = false } = supportedChips;
  const { chips: chipsFromEUR = [], isMaxAllowed: isMaxAllowedEUR = false } =
    chipsEUR;

  const currencySymbol = c.formatCurrencySymbol(currency);

  const formattedChips = chips.map((chip) => ({
    value: chip,
    label: `${chip} ${currencySymbol}`
  }));

  const formattedFromEURChips = chipsFromEUR.map((chip) => {
    const { value, label } = getConvertChips(chip);

    return {
      value,
      label: `${label} ${currencySymbol}`
    };
  });

  const pushMaxChip = (arr, isAllowed) => {
    if (!isAllowed) {
      return arr;
    }

    return [
      ...arr,
      {
        value: maxAmount,
        label: t('web.deposits.fiat.input.amount_in_fiat.chips.max')
      }
    ];
  };

  const formattedChipsWithMAX = pushMaxChip(formattedChips, isMaxAllowed);
  const formattedFromEURChipsWithMAX = pushMaxChip(
    formattedFromEURChips,
    isMaxAllowedEUR
  );

  const isOtherCurrency = isEmpty(formattedChips);

  return {
    isMaxAllowed: isOtherCurrency ? isMaxAllowedEUR : isMaxAllowed,
    formattedChips: isOtherCurrency
      ? formattedFromEURChipsWithMAX
      : formattedChipsWithMAX
  };
};
