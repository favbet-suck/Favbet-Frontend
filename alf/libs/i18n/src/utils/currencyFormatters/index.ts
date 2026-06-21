import { find, isNumber } from 'lodash-es';
import {
  EXCLUDED_CURRENCY_SYMBOLS,
  LANG_CURRENCY_SIGNS
} from '../../constants';
import { LangCurrencySigns } from '../../types/langCurrencySigns';

export const currencyFormatters = (
  language: string,
  currencyFormats: LangCurrencySigns
) => ({
  formatCurrency: (
    num: number,
    grade = currencyFormats
      ? (currencyFormats[language] || currencyFormats.default)[0]
      : '',
    decimal = currencyFormats
      ? (currencyFormats[language] || currencyFormats.default)[1]
      : '',
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    haveRounding = true
  ) => {
    let currencyValue = Number(num);
    if (haveRounding) {
      const hasMoreThanTwoDigits = num?.toString().split('.')[1]?.length > 2;
      currencyValue = hasMoreThanTwoDigits
        ? Math.floor(currencyValue * 100) / 100
        : currencyValue;
    }

    if (!isNumber(currencyValue)) {
      return '';
    }

    const signs =
      !grade && !decimal
        ? LANG_CURRENCY_SIGNS[language as keyof typeof LANG_CURRENCY_SIGNS] ||
          LANG_CURRENCY_SIGNS.default
        : [];
    const gradeSign = grade || signs[0] || '';
    const decimalSign = decimal || signs[1] || '';

    const baseFormat = currencyValue
      .toLocaleString('en-US', { minimumFractionDigits, maximumFractionDigits })
      .split(',')
      .join('G')
      .split('.')
      .join('D');

    return baseFormat.split('G').join(gradeSign).split('D').join(decimalSign);
  },

  toNumber: (
    stringAmount: string,
    grade = currencyFormats
      ? (currencyFormats[language] || currencyFormats.default)[0]
      : '',
    decimal = currencyFormats
      ? (currencyFormats[language] || currencyFormats.default)[1]
      : ''
  ) => {
    const currencyValue = Number(stringAmount);

    if (isNumber(currencyValue) && !Number.isNaN(currencyValue)) {
      return currencyValue;
    }

    const signs =
      !grade && !decimal
        ? LANG_CURRENCY_SIGNS[language as keyof typeof LANG_CURRENCY_SIGNS] ||
          LANG_CURRENCY_SIGNS.default
        : [];
    const gradeSign = grade || signs[0] || ',';
    const decimalSign = decimal || signs[1] || '.';

    return Number(
      stringAmount.split(gradeSign).join('').split(decimalSign).join('.')
    );
  },
  formatCurrencySymbol: (currency: string) => {
    try {
      const formattedCurrency = currency.trim().toLocaleUpperCase();

      if (EXCLUDED_CURRENCY_SYMBOLS[formattedCurrency]) {
        return EXCLUDED_CURRENCY_SYMBOLS[formattedCurrency];
      }

      const currencySymbol =
        find(
          new Intl.NumberFormat('uk-UA', {
            style: 'currency',
            currency: formattedCurrency,
            currencyDisplay: 'narrowSymbol'
          }).formatToParts(0),
          ['type', 'currency']
        )?.value ?? '';

      return currencySymbol.toLocaleUpperCase() ?? currency;
    } catch {
      return currency || '';
    }
  }
});
