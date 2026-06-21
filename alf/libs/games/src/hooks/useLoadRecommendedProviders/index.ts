import { useEffect, useState } from 'react';
import {
  gamesStoreActions,
  useGetRecommendedProvidersIsLoaded
} from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useShouldRecommendedProvidersBeLoaded } from '../useShouldRecommendedProvidersBeLoaded';

const { GET_RECOMMENDED_PROVIDERS } = gamesStoreActions;

export const useLoadRecommendedProviders = (casinoType: CasinoTypeUnion) => {
  const [isLoading, setIsLoading] = useState(false);
  const shouldRecommendedProvidersBeLoaded =
    useShouldRecommendedProvidersBeLoaded();

  const recommendedProvidersIsLoaded =
    useGetRecommendedProvidersIsLoaded(casinoType);

  useEffect(() => {
    (async () => {
      if (
        shouldRecommendedProvidersBeLoaded &&
        !isLoading &&
        !recommendedProvidersIsLoaded
      ) {
        setIsLoading(true);
        await GET_RECOMMENDED_PROVIDERS(casinoType);
        setIsLoading(false);
      }
    })();
  }, [
    shouldRecommendedProvidersBeLoaded,
    isLoading,
    recommendedProvidersIsLoaded,
    casinoType
  ]);
};
