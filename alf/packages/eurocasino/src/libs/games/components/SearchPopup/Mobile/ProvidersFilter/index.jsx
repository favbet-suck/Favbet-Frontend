import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  FILTER_TYPES,
  useGamesFeed,
  useLocalSearchFilter,
  useProvidersData
} from '@namespace/games';
import { MAX_SELECTED_FILTER_ITEMS } from '../../../../constants';
import { useGetProviderTagsConfig } from '../../../../hooks/useGetProviderTagsConfig';
import { SingleProviderItem } from '../../Content/Shared/SingleProviderItem';
import { FilterCardWithDrawer } from '../FilterCardWithDrawer';

import styles from './index.module.css';

export const GamesSearchProvidersFilter = ({
  feedName,
  selectedProviders,
  onResetClick,
  onApplyClick: onApplyClickProp,
  isLoading,
  onDrawerStateChange
}) => {
  const {
    gamesFilterConfig = {},
    showGamesCountersForCategoriesAndProviders = false
  } = useOtherSettings();
  const {
    maxSelectedProviders = MAX_SELECTED_FILTER_ITEMS,
    showProvidersTags
  } = gamesFilterConfig;

  const gamesFeed = useGamesFeed(feedName);
  const providersData = useProvidersData();

  const { providersIds = [] } = gamesFeed || {};

  const { filter, onFilterItemClick, onReset, wasFilterChanged } =
    useLocalSearchFilter(selectedProviders);

  const tagsConfig = useGetProviderTagsConfig();

  return providersIds.length ? (
    <FilterCardWithDrawer
      filterId={FILTER_TYPES.PROVIDERS}
      filterBodyTextKey="web.games.search.filters.providers.notif"
      cardTitleTextKey="web.games.search.filters.providers"
      onResetClick={onResetClick}
      onApplyClick={() => onApplyClickProp(filter)}
      onDrawerCloseClick={onReset}
      selectedQuantity={selectedProviders?.length}
      isLoading={isLoading}
      wasFilterChanged={wasFilterChanged}
      isFilterFilled={!!filter.length}
      onDrawerStateChange={onDrawerStateChange}
    >
      <Box className={styles.providersWrapper} data-role="providers-wrapper">
        {providersIds.map((providerId) => {
          const providerData = providersData[providerId];
          const providersTotalGames =
            gamesFeed.providersTotalGames?.[providerId];
          const isActive = filter.includes(providerData.id);
          const isDisabled = !isActive && filter.length >= maxSelectedProviders;
          return (
            <SingleProviderItem
              key={providerData.id}
              onFilterItemClick={onFilterItemClick}
              providerData={providerData}
              isActive={isActive}
              isDisabled={isDisabled}
              tagsConfig={tagsConfig}
              showProvidersTags={showProvidersTags}
              providersTotalGames={providersTotalGames}
              showGamesCountersForCategoriesAndProviders={
                showGamesCountersForCategoriesAndProviders
              }
            />
          );
        })}
      </Box>
    </FilterCardWithDrawer>
  ) : null;
};
