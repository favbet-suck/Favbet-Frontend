import { formatCurrencyWithConversion } from './index';

describe('formatCurrencyWithConversion', () => {
  it('returns base currency only when conversion disabled', () => {
    const result = formatCurrencyWithConversion({
      currency: 'EUR',
      convertationEnabled: false,
      convertedAmount: '10.00',
      convertedCurrency: 'USD'
    });

    expect(result).toEqual('EUR');
  });

  it('returns base currency with converted amount', () => {
    const result = formatCurrencyWithConversion({
      currency: 'EUR',
      convertationEnabled: true,
      convertedAmount: '10.00',
      convertedCurrency: 'USD'
    });

    expect(result).toEqual('EUR | 10.00 USD');
  });

  it('ignores incomplete converted data', () => {
    const result = formatCurrencyWithConversion({
      currency: 'EUR',
      convertationEnabled: true,
      convertedAmount: '10.00'
    });

    expect(result).toEqual('EUR');
  });
});
