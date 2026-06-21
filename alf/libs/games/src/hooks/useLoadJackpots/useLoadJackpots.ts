import { useContext, useEffect } from 'react';
import { allPass, filter } from 'ramda';
import { SiteSettingsContext, useComponentConfig } from '@namespace/cms';
import { gamesStoreActions, useProvider } from '../../store';
import { IProviderJackpotCmsConfig } from '../../types';
import { normalizeProvidersJackpots } from '../../utils';
import { getJackpotByProviderAndJackpotCode } from '../api';

const { SET_PROVIDERS_JACKPOTS_DATA } = gamesStoreActions;

interface LoadJackpotsProps {
  selectedProvider: string;
  selectedCategory: string;
  updateInterval?: number;
  filteredJpConfigs?: IProviderJackpotCmsConfig[];
}

export const useLoadJackpots = ({
  selectedProvider,
  selectedCategory,
  updateInterval,
  filteredJpConfigs: outerFilteredJpConfigs
}: LoadJackpotsProps) => {
  const { jackpots: jackpotConfigs } = useComponentConfig();
  const provider = useProvider(selectedProvider);

  const [settings]: [
    {
      siteConfig: {
        defaultJackpotCurrency: string;
      };
    }
  ] = useContext(SiteSettingsContext);
  const { defaultJackpotCurrency } = settings.siteConfig;

  useEffect(() => {
    let cancelled = false;
    let inFlight = false;

    const isLobby = !selectedCategory && !selectedProvider;

    const filteredJpConfigs =
      outerFilteredJpConfigs ||
      filter(
        allPass([
          (config) =>
            config.showJackpotTickers === true ||
            config.showJackpotWidget === true,
          (config) =>
            selectedProvider ? config.providerId === provider.serviceId : true
        ]),
        (jackpotConfigs || []) as IProviderJackpotCmsConfig[]
      );

    const shouldLoadProviderJp = filteredJpConfigs.length > 0;

    if (
      (!isLobby && !shouldLoadProviderJp) ||
      (selectedProvider && !provider.serviceId)
    ) {
      return () => {};
    }

    const fetchJackpots = async () => {
      if (inFlight) {
        return;
      }
      inFlight = true;
      const providerJpsPromises = filteredJpConfigs.map(
        ({ providerId, jackpotCode }) =>
          getJackpotByProviderAndJackpotCode({
            providerId,
            jackpotCode,
            currencyCode: defaultJackpotCurrency
          })
      );

      const allResults = await Promise.allSettled([
        ...providerJpsPromises
      ]).then((res) =>
        res.map((resItem) =>
          resItem.status === 'fulfilled' ? resItem.value : null
        )
      );

      const providersJackpotsData = normalizeProvidersJackpots(allResults);

      if (!cancelled) {
        SET_PROVIDERS_JACKPOTS_DATA(providersJackpotsData);
      }
      inFlight = false;
    };

    fetchJackpots();

    if (updateInterval) {
      const intervalId = setInterval(fetchJackpots, updateInterval);

      return () => {
        cancelled = true;
        clearInterval(intervalId);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [
    selectedProvider,
    selectedCategory,
    jackpotConfigs,
    defaultJackpotCurrency,
    provider.serviceId,
    updateInterval,
    outerFilteredJpConfigs
  ]);
};
