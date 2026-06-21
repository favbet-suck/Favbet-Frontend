import { useContext, useEffect } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { CURRENCY_CODE_TO_SYMBOL } from '@namespace/helpers';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { gamesStoreActions } from '../../store';
import { normalizeProvidersJackpots } from '../../utils';
import { getJackpotByProviderAndJackpotCode } from '../api';

type SiteSettingsType = {
  siteConfig: {
    defaultJackpotCurrency?: string;
  };
};

const { SET_PROVIDERS_JACKPOTS_DATA } = gamesStoreActions;
type PreparedJackpotType = {
  providerId: string;
  jackpotCode?: string;
};
export const useLoadJackpotByProviderAndJackpotCode = ({
  preparedJackpots,
  shouldBeLoaded,
  updateInterval
}: {
  preparedJackpots: PreparedJackpotType[];
  shouldBeLoaded?: boolean;
  updateInterval?: number;
}) => {
  const [settings]: [SiteSettingsType] = useContext(SiteSettingsContext);
  const { currency = '' } = useActiveWalletFields(['currency']);
  const { defaultJackpotCurrency = '' } = settings.siteConfig;
  const userCurrency = (currency || defaultJackpotCurrency).toUpperCase();

  const loadJackpotByProviderAndJackpotCode = async () => {
    const isCurrencySign = Object.values(CURRENCY_CODE_TO_SYMBOL).includes(
      userCurrency
    );

    const currencyCode = isCurrencySign
      ? Object.entries(CURRENCY_CODE_TO_SYMBOL).find(
          ([, currencySymbol]) => currencySymbol === userCurrency
        )?.[0] || ''
      : userCurrency;

    const preparedJackpotsPromises = preparedJackpots.map(
      ({ providerId, jackpotCode }) =>
        getJackpotByProviderAndJackpotCode({
          providerId,
          jackpotCode,
          currencyCode
        })
    );

    const preparedJackpotsResults = await Promise.allSettled(
      preparedJackpotsPromises
    ).then((res) =>
      res.map((resItem) =>
        resItem.status === 'fulfilled' ? resItem.value : null
      )
    );

    const providersJackpotsData = normalizeProvidersJackpots(
      preparedJackpotsResults
    );

    SET_PROVIDERS_JACKPOTS_DATA(providersJackpotsData);
  };

  useEffect(() => {
    if (!shouldBeLoaded) {
      return () => {};
    }

    loadJackpotByProviderAndJackpotCode();

    if (updateInterval) {
      const intervalId = setInterval(
        loadJackpotByProviderAndJackpotCode,
        updateInterval
      );

      return () => clearInterval(intervalId);
    }

    return () => {};
  }, [shouldBeLoaded]);
};
