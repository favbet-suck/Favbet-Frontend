import { memo, useCallback } from 'react';
import { Box } from '@alf/uikit';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import {
  FILTER_TYPES,
  MAX_SELECTED_FILTER_ITEMS
} from '../../../../../../constants';
import { usePrepareCategoriesForSearchFilter } from '../../../../../../hooks/usePrepareCategoriesForSearchFilter';
import type { IGamesConfig } from '../../../../../../types';
import { SingleCategoryItem } from '../../../Shared/SingleCategoryItem';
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
}: {
  feedName: string;
  onApplyClick: (selected: string[]) => void;
  onResetClick: () => void;
  filter: string[];
  onFilterItemClick: (id: string, type: string) => void;
  onReset: () => void;
  wasFilterChanged: boolean;
}) => {
  const { categoryLogos }: IGamesConfig = useComponentConfig();
  const { default: logoDefault } = categoryLogos || {};
  const {
    gamesFilterConfig = {}
  }: { gamesFilterConfig?: { maxSelectedCategories?: number } } =
    useOtherSettings() || {};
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
    >
      <Box
        className={styles.categoriesWrapper}
        data-role="categories-dropdown-list-container"
      >
        {preparedCategories?.ids?.map((categoryName: string) => {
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
              categoryData={{
                ...categoryDataPrepared,
                logo: categoryDataPrepared.logo ?? ''
              }}
              isActive={isActive}
              isDisabled={isDisabled}
            />
          );
        })}
      </Box>
    </BaseDropDown>
  );
};

export default memo(CategoriesDropDown);
