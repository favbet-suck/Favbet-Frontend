import { renderHook } from '@testing-library/react';
import { useCryptoAmountFormatter } from './index';

const mockUseOtherSettings = jest.fn();
const mockCryptoFormatterUtil = jest.fn();

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => mockUseOtherSettings()
}));

jest.mock('../../utils/cryptoFormatterUtil', () => ({
  cryptoFormatterUtil: (...args: string[]) => mockCryptoFormatterUtil(...args)
}));

describe('useCryptoAmountFormatter', () => {
  it('passes crypto amount factor to util', () => {
    mockUseOtherSettings.mockReturnValue({ cryptoAmountFactor: 4 });
    mockCryptoFormatterUtil.mockReturnValue('formatted');

    const { result } = renderHook(() => useCryptoAmountFormatter());

    const value = result.current.cryptoFormatter(1.2345, { fillZeros: false });

    expect(mockCryptoFormatterUtil).toHaveBeenCalledWith(1.2345, {
      cryptoAmountFactor: 4,
      fillZeros: false
    });
    expect(value).toBe('formatted');
  });
});
