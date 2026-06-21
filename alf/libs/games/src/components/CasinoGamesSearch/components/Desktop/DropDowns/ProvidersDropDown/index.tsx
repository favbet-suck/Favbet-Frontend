import { memo, useCallback } from 'react';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  FILTER_TYPES,
  MAX_SELECTED_FILTER_ITEMS
} from '../../../../../../constants';
import { useGetProviderTagsConfig } from '../../../../../../hooks';
import { useGamesFeed, useProvidersData } from '../../../../../../store';
import { SingleProviderItem } from '../../../Shared/SingleProviderItem';
import BaseDropDown from '../BaseDropDown';

import styles from './index.module.css';

const ProvidersDropDown = ({
  feedName,
  onApplyClick,
  onResetClick,
  filter,
  onFilterItemClick,
  onReset,
  wasFilterChanged
}: {
  feedName: string;
  onApplyClick: (selected: string[]) => void;
  onResetClick: () => void;
  filter: string[];
  onFilterItemClick: (id: string, type: string) => void;
  onReset: () => void;
  wasFilterChanged: boolean;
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

  const gamesFeed = useGamesFeed(feedName) as {
    providersIds?: string[];
  };
  const providersData = useProvidersData() as Record<
    string,
    { id: string; providerName: string; tag?: string }
  >;

  const { providersIds = [] } = gamesFeed || {};

  const tagsConfig = useGetProviderTagsConfig();

  const handleOnApplyClick = useCallback(
    () => onApplyClick(filter),
    [onApplyClick, filter]
  );

  const handleReset = useCallback(() => {
    onResetClick();
    onReset();
  }, [onResetClick, onReset]);

  return (
    <BaseDropDown
      name={FILTER_TYPES.PROVIDERS}
      wasFilterChanged={!wasFilterChanged}
      isFilterFilled={!!filter.length}
      onResetClick={handleReset}
      onApplyClick={handleOnApplyClick}
      selectedQuantity={filter?.length}
      resetSelectedItems={onReset}
    >
      <Box
        className={styles.providersWrapper}
        data-role="providers-dropdown-list-container"
      >
        {providersIds.map((providerId: string) => {
          const providerData = providersData[providerId];
          const isActive = filter.includes(providerData.id);
          const isDisabled = !isActive && filter.length >= maxSelectedProviders;
          return (
            <SingleProviderItem
              key={providerData.id}
              onFilterItemClick={onFilterItemClick}
              providerData={{
                ...providerData,
                label: providerData.providerName
              }}
              isActive={isActive}
              isDisabled={isDisabled}
              tagsConfig={tagsConfig}
              showProvidersTags={showProvidersTags}
            />
          );
        })}
      </Box>
    </BaseDropDown>
  );
};

export default memo(ProvidersDropDown);
