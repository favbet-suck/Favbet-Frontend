import { FC } from 'react';
import { Box, Button } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  useGeneralCollectionsInfoForFiltering,
  useGetURLFilters
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { FilterButton } from './FilterButton';

import styles from './index.module.css';

type CasinoTypeUnion = 'casino' | 'casinoLive' | 'instantGames';

interface ISearchFiltersDesktopProps {
  openProvidersSearchModal: () => void;
  openGamesSearchModal: () => void;
  openCollectionsModal: () => void;
  actualIsProvidersShown?: boolean;
  showSearch?: boolean;
  casinoType: CasinoTypeUnion;
}

const SearchFiltersDesktop: FC<ISearchFiltersDesktopProps> = ({
  openProvidersSearchModal,
  actualIsProvidersShown,
  openGamesSearchModal,
  openCollectionsModal,
  showSearch,
  casinoType
}) => {
  const { t } = useI18n();
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const { collectionsMenuButtonConfig } = useOtherSettings();
  const collectionFilterButtonDesktopConfig =
    collectionsMenuButtonConfig?.desktop;

  const { isCollectionsFeedEmpty } = useGeneralCollectionsInfoForFiltering({
    casinoType,
    selectedProviderId: selectedProvider,
    selectedCategoryId: selectedCategory
  });

  return (
    <Box className={styles.filtersLeftSectionWrapper}>
      {showSearch && (
        <Box
          className={styles.desktopButtonWrapper}
          data-role="search-button-wrapper"
        >
          <Button
            onClick={openGamesSearchModal}
            intent="quaternary"
            className={styles.desktopButton}
            data-role="c-search-button"
            iconLeft={
              <Icon
                className={styles.desktopIcon}
                size="m"
                name="icons/general/action/search"
              />
            }
            customIconSize="m"
          >
            {t('web.games.search.placeholder')}
          </Button>
        </Box>
      )}
      {!isCollectionsFeedEmpty && (
        <FilterButton
          isDesktop={true}
          onClick={openCollectionsModal}
          buttonTitle={t('web.games.widget.collections')}
          data-role="c-collections-button"
          buttonIconName="icons/casino/item/fruits"
          useAnimation={collectionFilterButtonDesktopConfig?.useBorderAnimation}
        />
      )}
      {actualIsProvidersShown && (
        <FilterButton
          isDesktop={true}
          onClick={openProvidersSearchModal}
          buttonTitle={t('web.games.search.filters.providers')}
          data-role="c-providerFilterButton"
          buttonIconName="icons/general/state/settings-default"
        />
      )}
    </Box>
  );
};

export default SearchFiltersDesktop;
