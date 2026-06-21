import { type CasinoTypeUnion } from '../../../types';
import { useGamesStore } from '../../store';

export const useGetRecommendedProvidersIsLoaded = (
  casinoType: CasinoTypeUnion
) => {
  return useGamesStore(
    (store) => !!store.recommendedProviders[casinoType]?.isLoaded
  );
};
