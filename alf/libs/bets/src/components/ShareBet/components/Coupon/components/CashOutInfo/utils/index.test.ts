import { formatPayoutAmount } from './index';

describe('formatPayoutAmount: ', () => {
  test('should format cardSumOut and append currency when cardResult is not UNDEFINED', () => {
    const result = formatPayoutAmount({
      cardResult: 'win',
      cardSumWin: '0',
      cardSumOut: '1234.5',
      cardCurrency: 'USD'
    });
    expect(result).toBe('1234.50 USD');
  });

  test('should format cardSumWin when cardResult is UNDEFINED', () => {
    const result = formatPayoutAmount({
      cardResult: 'undefined',
      cardSumWin: '5678.9',
      cardSumOut: '0',
      cardCurrency: 'EUR'
    });
    expect(result).toBe('5678.90 EUR');
  });

  test('should use "00.00" for payout when amount is "—"', () => {
    const result = formatPayoutAmount({
      cardResult: 'win',
      cardSumWin: '0',
      cardSumOut: '—',
      cardCurrency: 'GBP'
    });
    expect(result).toBe('00.00 GBP');
  });

  test('should format integer values appended with two decimal places', () => {
    const result = formatPayoutAmount({
      cardResult: 'win',
      cardSumWin: '0',
      cardSumOut: '50',
      cardCurrency: 'AUD'
    });
    expect(result).toBe('50.00 AUD');
  });

  test('should round cardSumOut to two decimal places correctly', () => {
    const result = formatPayoutAmount({
      cardResult: 'win',
      cardSumWin: '0',
      cardSumOut: '1234.567',
      cardCurrency: 'CAD'
    });
    expect(result).toBe('1234.57 CAD');
  });
});
