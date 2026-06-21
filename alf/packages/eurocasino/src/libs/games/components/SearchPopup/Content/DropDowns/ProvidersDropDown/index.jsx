import { memo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { FILTER_TYPES, useGamesFeed, useProvidersData } from '@namespace/games';
import { MAX_SELECTED_FILTER_ITEMS } from '../../../../../constants';
import { useGetProviderTagsConfig } from '../../../../../hooks/useGetProviderTagsConfig';
import { SingleProviderItem } from '../../Shared/SingleProviderItem';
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
    </BaseDropDown>
  );
};

ProvidersDropDown.propTypes = {
  feedName: PropTypes.string,
  onApplyClick: PropTypes.func,
  onResetClick: PropTypes.func,
  filter: PropTypes.array,
  onFilterItemClick: PropTypes.func,
  onReset: PropTypes.func,
  wasFilterChanged: PropTypes.bool
};

export default memo(ProvidersDropDown);
