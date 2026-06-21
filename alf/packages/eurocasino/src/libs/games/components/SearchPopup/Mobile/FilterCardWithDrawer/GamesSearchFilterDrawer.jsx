import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { FilterDrawer } from '../FilterDrawer';

import styles from './index.module.css';

export const GamesSearchFilterDrawer = ({
  filterId = '',
  children,
  onResetClick,
  onApplyClick,
  onDrawerCloseClick,
  titleTextKey,
  filterBodyTextKey,
  toggleDrawer,
  wasFilterChanged,
  isFilterFilled,
  isOpen
}) => {
  const { t } = useI18n();

  return (
    <FilterDrawer
      onToggle={() => {
        toggleDrawer();
        onDrawerCloseClick();
      }}
      title={
        <AText
          breed="B"
          size="xl"
          color="txt_color_1"
          data-role={`games-search-filter-title${filterId ? `_${filterId}` : ''}`}
        >
          {t(titleTextKey)}
        </AText>
      }
      onResetClick={onResetClick}
      onApplyClick={() => {
        onApplyClick();
        toggleDrawer();
      }}
      {...{ wasFilterChanged, isFilterFilled, filterId, isOpen }}
    >
      <Box
        direction="column"
        padding="m"
        className={styles.drawerBodyContainer}
        data-role="game-search-filter-body-container"
      >
        <Box data-role="game-search-filter-title-container" margin="0 0 s 0">
          <AText
            size="m"
            color="txt_color_1"
            data-role="game-search-filter-title"
          >
            {t(filterBodyTextKey)}
          </AText>
        </Box>
        {children}
      </Box>
    </FilterDrawer>
  );
};
