import * as formatAmountModule from '../formatAmount';
import { cryptoFormatterUtil } from './index';

describe('libs/common/utils/cryptoFormatterUtil', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });
  it('returns original value for non-numeric input', () => {
    expect(cryptoFormatterUtil('not-a-number')).toBe('not-a-number');
  });

  it('formats zero with default factor and zeros', () => {
    expect(cryptoFormatterUtil(0)).toBe('0.00000000');
  });

  it('formats numeric amount without filling zeros', () => {
    const result = cryptoFormatterUtil(1.23456789, {
      cryptoAmountFactor: 4,
      fillZeros: false
    });

    expect(result).toBe('1.2346');
  });

  it('parses string amounts before formatting', () => {
    const result = cryptoFormatterUtil('2.5', {
      cryptoAmountFactor: 2,
      fillZeros: false
    });

    expect(result).toBe('2.50');
  });

  it('falls back to formatted result when formatter returns undefined', () => {
    jest
      .spyOn(formatAmountModule, 'formatAmount')
      .mockReturnValueOnce(undefined);

    const result = cryptoFormatterUtil(1.2, {
      cryptoAmountFactor: 2,
      fillZeros: false
    });

    expect(result).toBe('1.20');
  });
});
