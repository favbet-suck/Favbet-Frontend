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
}: {
  filterId?: string;
  children: React.ReactNode;
  onResetClick: () => void;
  onApplyClick: () => void;
  onDrawerCloseClick: () => void;
  titleTextKey: string;
  filterBodyTextKey: string;
  toggleDrawer: () => void;
  wasFilterChanged: boolean;
  isFilterFilled: boolean;
  isOpen: boolean;
}) => {
  const { t } = useI18n();

  return (
    <FilterDrawer
      onToggle={() => {
        toggleDrawer();
        onDrawerCloseClick();
      }}
      title={t(titleTextKey)}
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
        <Box justify="center" data-role="game-search-filter-title-container">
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
