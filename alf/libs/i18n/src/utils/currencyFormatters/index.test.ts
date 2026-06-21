import { LangCurrencySigns } from '../../types/langCurrencySigns';
import { currencyFormatters } from './index';

describe('i18n/currencyFormat', () => {
  const formats: LangCurrencySigns = {
    en: [',', '.'],
    ru: [' ', '.'],
    uk: [' ', '.'],
    default: [',', '.']
  };

  it('should format number according to en formats', () => {
    const c = currencyFormatters('en', formats);
    expect(c.formatCurrency(100000)).toBe('100,000.00');
  });

  it('should format number according to ru formats', () => {
    const c = currencyFormatters('ru', formats);
    expect(c.formatCurrency(100000)).toBe('100 000.00');
  });

  it('should format number according to default formats', () => {
    const c = currencyFormatters('', formats);
    expect(c.formatCurrency(100000)).toBe('100,000.00');
  });

  it('should format number with custom grade and decimal delimiter', () => {
    const c = currencyFormatters('en', formats);
    expect(c.formatCurrency(100000, ':', '*')).toBe('100:000*00');
  });

  it('should return value with 2 decimal places and rounded down', () => {
    const c = currencyFormatters('', formats);
    expect(c.formatCurrency(9.9999)).toBe('9.99');
  });
});
