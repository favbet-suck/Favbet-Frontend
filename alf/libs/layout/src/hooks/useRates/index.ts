import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { cryptoRateActions } from '@namespace/user';
import {
  useBettingCurrency,
  useUserInfoLoaded
} from '@namespace/user/src/store';

const { LOAD_CRYPTO_RATE } = cryptoRateActions;

export const useRates = () => {
  const { userInfoLoaded } = useUserInfoLoaded();
  const bettingCurrency = useBettingCurrency();
  const { crypto = {} } = useOtherSettings();
  const { isNeedLoadRates } = crypto;

  useEffect(() => {
    if (isNeedLoadRates && userInfoLoaded) {
      LOAD_CRYPTO_RATE(bettingCurrency || 'USD');
    }
  }, [bettingCurrency, isNeedLoadRates, userInfoLoaded]);
};
