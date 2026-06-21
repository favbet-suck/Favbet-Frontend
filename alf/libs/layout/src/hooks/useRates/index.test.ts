import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { cryptoRateActions } from '@namespace/user';
import {
  useBettingCurrency,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import { useRates } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/user', () => ({
  cryptoRateActions: {
    LOAD_CRYPTO_RATE: jest.fn()
  }
}));

jest.mock('@namespace/user/src/store', () => ({
  useBettingCurrency: jest.fn(),
  useUserInfoLoaded: jest.fn()
}));

const useOtherSettingsMocked = useOtherSettings as unknown as jest.Mock;
const useBettingCurrencyMocked = useBettingCurrency as unknown as jest.Mock;
const useUserInfoLoadedMocked = useUserInfoLoaded as unknown as jest.Mock;

describe('useRates', () => {
  const loadCryptoRateMocked =
    cryptoRateActions.LOAD_CRYPTO_RATE as unknown as jest.Mock;

  let userInfoLoadedValue = false;
  let bettingCurrencyValue: string | undefined;
  let isNeedLoadRatesValue = false;

  beforeEach(() => {
    jest.clearAllMocks();

    userInfoLoadedValue = false;
    bettingCurrencyValue = 'EUR';
    isNeedLoadRatesValue = false;

    useUserInfoLoadedMocked.mockImplementation(() => ({
      userInfoLoaded: userInfoLoadedValue
    }));

    useBettingCurrencyMocked.mockImplementation(() => bettingCurrencyValue);

    useOtherSettingsMocked.mockImplementation(() => ({
      crypto: { isNeedLoadRates: isNeedLoadRatesValue }
    }));
  });

  it('calls LOAD_CRYPTO_RATE when isNeedLoadRates=true and userInfoLoaded=true', () => {
    isNeedLoadRatesValue = true;
    userInfoLoadedValue = true;
    bettingCurrencyValue = 'UAH';

    renderHook(() => useRates());

    expect(loadCryptoRateMocked).toHaveBeenCalledTimes(1);
    expect(loadCryptoRateMocked).toHaveBeenCalledWith('UAH');
  });

  it('uses USD when bettingCurrency is missing', () => {
    isNeedLoadRatesValue = true;
    userInfoLoadedValue = true;
    bettingCurrencyValue = undefined;

    renderHook(() => useRates());

    expect(loadCryptoRateMocked).toHaveBeenCalledTimes(1);
    expect(loadCryptoRateMocked).toHaveBeenCalledWith('USD');
  });

  it('does not call LOAD_CRYPTO_RATE when isNeedLoadRates=false', () => {
    isNeedLoadRatesValue = false;
    userInfoLoadedValue = true;

    renderHook(() => useRates());

    expect(loadCryptoRateMocked).not.toHaveBeenCalled();
  });

  it('does not call LOAD_CRYPTO_RATE when userInfoLoaded=false', () => {
    isNeedLoadRatesValue = true;
    userInfoLoadedValue = false;

    renderHook(() => useRates());

    expect(loadCryptoRateMocked).not.toHaveBeenCalled();
  });

  it('re-triggers when dependencies change to a valid state', () => {
    isNeedLoadRatesValue = false;
    userInfoLoadedValue = false;
    bettingCurrencyValue = 'EUR';

    const { rerender } = renderHook(() => useRates());

    expect(loadCryptoRateMocked).not.toHaveBeenCalled();

    isNeedLoadRatesValue = true;
    rerender();

    expect(loadCryptoRateMocked).not.toHaveBeenCalled();

    userInfoLoadedValue = true;
    rerender();

    expect(loadCryptoRateMocked).toHaveBeenCalledTimes(1);
    expect(loadCryptoRateMocked).toHaveBeenCalledWith('EUR');

    bettingCurrencyValue = 'USD';
    rerender();

    expect(loadCryptoRateMocked).toHaveBeenCalledTimes(2);
    expect(loadCryptoRateMocked).toHaveBeenLastCalledWith('USD');
  });
});
