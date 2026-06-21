import { useCallback } from 'react';
import { useI18n } from '@namespace/i18n';

export const LANG_CURRENCY_SIGNS: Record<string, [string, string]> = {
  en: [',', '.'],
  ru: [' ', '.'],
  uk: [' ', '.'],
  default: [',', '.']
};

const parseAmount = (value: string | number): string => {
  const cleaned = String(value)
    .replace(/\s/g, '')
    .replace(/[.,](?=[^.,]*[.,])/g, '')
    .replace(',', '.')
    .replace(/[^0-9.-]/g, '');

  return parseFloat(cleaned).toFixed(2) || '0.00';
};

export const useFiatAmountFormatter = () => {
  const { language } = useI18n();

  const fiatFormatter = useCallback(
    (amount: string | number): string => {
      const [gradeSign, decimalSign] =
        LANG_CURRENCY_SIGNS[language] || LANG_CURRENCY_SIGNS.default;

      const numericValue = parseAmount(amount);

      if (!Number(numericValue) && Number(numericValue) !== 0) {
        return '';
      }

      return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
        .format(Number(numericValue))
        .replace(/,/g, gradeSign)
        .replace(/\./g, decimalSign);
    },
    [language]
  );

  return { fiatFormatter };
};
