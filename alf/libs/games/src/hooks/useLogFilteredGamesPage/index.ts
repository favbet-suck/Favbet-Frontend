import { useEffect } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import {
  JACKPOT_CATEGORY_PAGINATION_DEFAULT,
  MAX_RECOMMENDED_PROVIDERS_AMOUNT
} from '../../constants';
import {
  useGetRecommendedProvidersIds,
  useGetRecommendedProvidersIsLoaded,
  useIsFeedDataLoaded,
  useProvider
} from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useGeneralCollectionsInfoForFiltering } from '../useGeneralCollectionsInfoForFiltering';
import { useGetFeedName } from '../useGetFeedName';
import { useShouldRecommendedProvidersBeLoaded } from '../useShouldRecommendedProvidersBeLoaded';

export const useLogFilteredGamesPage = ({
  selectedCategory,
  selectedProvider,
  casinoType
}: {
  selectedProvider: string;
  selectedCategory: string;
  casinoType: CasinoTypeUnion;
}) => {
  const logAmplitude = useLogAmplitude();
  const { isSelectedProviderIsCollections } =
    useGeneralCollectionsInfoForFiltering({
      casinoType,
      selectedProviderId: selectedProvider,
      selectedCategoryId: selectedCategory
    });
  const providerData = useProvider(selectedProvider);
  const shouldRecommendedProvidersBeLoaded =
    useShouldRecommendedProvidersBeLoaded();
  const recommendedProvidersIsLoaded =
    useGetRecommendedProvidersIsLoaded(casinoType);

  const feedName = useGetFeedName(casinoType);
  const isLobbyFeedLoaded = useIsFeedDataLoaded(feedName);

  const recomendedProvidersIds = useGetRecommendedProvidersIds(
    casinoType,
    MAX_RECOMMENDED_PROVIDERS_AMOUNT
  );

  const { jackpotsWidgetConfig } = useOtherSettings();
  const { jackpotCategoryPagination = JACKPOT_CATEGORY_PAGINATION_DEFAULT } =
    jackpotsWidgetConfig ?? {};

  const isProviderPagination =
    selectedProvider &&
    selectedProvider !== jackpotCategoryPagination &&
    !isSelectedProviderIsCollections;

  useEffect(() => {
    if (selectedCategory) {
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_CATEGORY_OPEN,
        attributes: {
          category_name: isSelectedProviderIsCollections
            ? 'slots_collections'
            : selectedCategory,
          ...(isSelectedProviderIsCollections
            ? { collection_name: selectedCategory }
            : {})
        },
        isMatchPath: true
      });
    }
  }, [logAmplitude, selectedCategory]);

  const canProviderBeLogged =
    selectedProvider &&
    isLobbyFeedLoaded &&
    isProviderPagination &&
    providerData?.serviceId &&
    (shouldRecommendedProvidersBeLoaded ? recommendedProvidersIsLoaded : true);

  useEffect(() => {
    if (canProviderBeLogged) {
      const isFavoriteProvider =
        recomendedProvidersIds.includes(selectedProvider);
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_PROVIDER_OPEN,
        attributes: {
          provider_name: selectedProvider,
          section_name: casinoType,
          provider_id: Number(providerData.serviceId),
          is_favourite: isFavoriteProvider,
          ...(isFavoriteProvider
            ? {
                position_in_favourites: recomendedProvidersIds.findIndex(
                  (providerId) => providerId === selectedProvider
                )
              }
            : {})
        },
        isMatchPath: true
      });
    }
  }, [logAmplitude, canProviderBeLogged, selectedProvider]);
};
