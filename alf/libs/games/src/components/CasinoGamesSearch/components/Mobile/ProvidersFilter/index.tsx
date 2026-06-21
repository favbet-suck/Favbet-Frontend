import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  FILTER_TYPES,
  MAX_SELECTED_FILTER_ITEMS
} from '../../../../../constants';
import {
  useGetProviderTagsConfig,
  useLocalSearchFilter
} from '../../../../../hooks';
import { useGamesFeed, useProvidersData } from '../../../../../store';
import { SingleProviderItem } from '../../Shared/SingleProviderItem';
import { FilterCardWithDrawer } from '../FilterCardWithDrawer';

import styles from './index.module.css';

export const GamesSearchProvidersFilter = ({
  feedName,
  selectedProviders,
  onResetClick,
  onApplyClick: onApplyClickProp,
  isLoading
}: {
  feedName: string;
  selectedProviders: string[];
  onResetClick: () => void;
  onApplyClick: (selected: string[]) => void;
  isLoading?: boolean;
}) => {
  const {
    gamesFilterConfig = {}
  }: {
    gamesFilterConfig?: {
      maxSelectedProviders?: number;
      showProvidersTags?: boolean;
    };
  } = useOtherSettings() || {};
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
    >
      <Box className={styles.providersWrapper} data-role="providers-wrapper">
        {providersIds.map((providerId: string) => {
          const providerDataRaw = providersData[providerId];
          const providerData = {
            ...(providerDataRaw ?? {}),
            label: providerDataRaw?.providerName ?? ''
          };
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
            />
          );
        })}
      </Box>
    </FilterCardWithDrawer>
  ) : null;
};
