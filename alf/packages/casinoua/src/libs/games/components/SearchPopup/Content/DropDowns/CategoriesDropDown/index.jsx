import { memo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { Box } from '@alf/uikit';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import {
  FILTER_TYPES,
  usePrepareCategoriesForSearchFilter
} from '@namespace/games';
import { MAX_SELECTED_FILTER_ITEMS } from '../../../../../constants';
import { SingleCategoryItem } from '../../Shared/SingleCategoryItem';
import BaseDropDown from '../BaseDropDown';

import styles from './index.module.css';

const CategoriesDropDown = ({
  feedName,
  onApplyClick,
  onResetClick,
  filter,
  onFilterItemClick,
  onReset,
  wasFilterChanged
}) => {
  const { categoryLogos } = useComponentConfig();
  const { default: logoDefault } = categoryLogos || {};
  const { gamesFilterConfig = {} } = useOtherSettings();
  const { maxSelectedCategories = MAX_SELECTED_FILTER_ITEMS } =
    gamesFilterConfig;

  const preparedCategories = usePrepareCategoriesForSearchFilter(feedName);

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
      name={FILTER_TYPES.CATEGORIES}
      wasFilterChanged={!wasFilterChanged}
      isFilterFilled={!!filter.length}
      onResetClick={handleReset}
      onApplyClick={handleOnApplyClick}
      selectedQuantity={filter?.length}
      resetSelectedItems={onReset}
      classNames={{
        expandedContentWrapper: styles.categoriesExpandedContentWrapper
      }}
    >
      <Box
        className={styles.categoriesWrapper}
        data-role="categories-dropdown-list-container"
      >
        {preparedCategories?.ids?.map((categoryName) => {
          const categoryData = preparedCategories.data[categoryName];
          const categoryDataPrepared = {
            ...categoryData,
            logo: categoryData.logo || logoDefault
          };
          const isActive = filter?.includes(categoryDataPrepared.id);
          const isDisabled =
            !isActive && filter.length >= maxSelectedCategories;
          return (
            <SingleCategoryItem
              key={categoryDataPrepared.id}
              onFilterItemClick={onFilterItemClick}
              categoryData={categoryDataPrepared}
              isActive={isActive}
              isDisabled={isDisabled}
            />
          );
        })}
      </Box>
    </BaseDropDown>
  );
};

CategoriesDropDown.propTypes = {
  feedName: PropTypes.string,
  onApplyClick: PropTypes.func,
  onResetClick: PropTypes.func,
  filter: PropTypes.array,
  onFilterItemClick: PropTypes.func,
  onReset: PropTypes.func,
  wasFilterChanged: PropTypes.bool
};

export default memo(CategoriesDropDown);
