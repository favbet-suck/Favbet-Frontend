import { isEmpty } from 'ramda';
import { createSelector } from 'reselect';
import { useGetFeedName } from '../../../hooks/useGetFeedName';
import type { CasinoTypeUnion } from '../../../types';
import { useGamesSelector } from '../../store';
import { GamesStorageType } from '../../types';
import { useGetProvidersIds } from '../useGetProvidersIds';

const selectProviderServiceIdToProviderIdMap = (state: GamesStorageType) =>
  state.providers.serviceIdToProviderId;

const selectRecommendedProvidersServiceIds = (
  state: GamesStorageType,
  casinoType: CasinoTypeUnion
) => state.recommendedProviders[casinoType]?.providersServiceIds;

const EMPTY_ARRAY: string[] = [];

export const selectRecommendedProvidersIds = (
  casinoType: CasinoTypeUnion,
  limit: number,
  currentCasinoProvidersIds: string[]
) =>
  createSelector(
    [
      selectProviderServiceIdToProviderIdMap,
      (state) => selectRecommendedProvidersServiceIds(state, casinoType)
    ],
    (providerServiceIdToProviderIdMap, recommendedProvidersServiceIds) => {
      if (
        !recommendedProvidersServiceIds?.length ||
        isEmpty(providerServiceIdToProviderIdMap)
      ) {
        return EMPTY_ARRAY;
      }
      return [
        ...new Set(
          recommendedProvidersServiceIds
            .map(
              (serviceId) => providerServiceIdToProviderIdMap[`${serviceId}`]
            )
            .filter(Boolean)
        )
      ]
        .filter((recProv) => currentCasinoProvidersIds.includes(recProv))
        .slice(0, limit);
    }
  );

export const useGetRecommendedProvidersIds = (
  casinoType: CasinoTypeUnion,
  limit: number
) => {
  const feedName = useGetFeedName(casinoType);

  const currentCasinoProvidersIds = useGetProvidersIds(feedName);

  return useGamesSelector(selectRecommendedProvidersIds, [
    casinoType,
    limit,
    currentCasinoProvidersIds || []
  ]);
};
