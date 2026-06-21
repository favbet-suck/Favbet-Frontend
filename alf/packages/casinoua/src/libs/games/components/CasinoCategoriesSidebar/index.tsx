import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  CASINO_TYPE,
  IS_USE_PLEX_API,
  useGamesFeed,
  useGeneralCollectionsInfoForFiltering,
  useGetFeedName,
  useGetURLFilters,
  useProvidersData
} from '@namespace/games';
import { IGamesConfig } from '@namespace/games/src/types'; // TODO: import just from games after games fully moved to TS
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGetCategoriesList } from '../../hooks';
import { CollectionsPopup } from '../CollectionsPopup';
import { ProvidersPopup } from '../ProvidersPopup';
import { SearchPopup } from '../SearchPopup';
import { Skelet } from './Skelet';

import styles from './index.module.css';

const POPUP_TYPE = {
  SEARCH_POPUP: 'SEARCH_POPUP',
  PROVIDER_POPUP: 'PROVIDER_POPUP',
  COLLECTIONS_POPUP: 'COLLECTIONS_POPUP'
};

const initialPopupsState = {
  [POPUP_TYPE.SEARCH_POPUP]: false,
  [POPUP_TYPE.PROVIDER_POPUP]: false,
  [POPUP_TYPE.COLLECTIONS_POPUP]: false
};

type CasinoCategoriesSidebarProps = {
  config: IGamesConfig;
};

const CasinoCategoriesSidebar: React.FC<CasinoCategoriesSidebarProps> = ({
  config
}) => {
  const {
    showProviders = false,
    showSearch = true,
    categoryLogos = { default: '' },
    showProvidersTags = false,
    casinoType
  } = config;
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);

  const { isCasinoSidebarOpenedByDefault = true } = useOtherSettings();
  const [isOpen, setIsOpen] = useState(isCasinoSidebarOpenedByDefault);
  const [popupsStatus, setPopupsStatus] = useState(initialPopupsState);

  const [selectedProviderId, selectedCategory] = useGetURLFilters(casinoType);
  const providersData = useProvidersData();
  const selectedProvider = providersData[selectedProviderId];

  const { isProvidersLoaded } = useGamesFeed(feedName) || {};

  // TODO: This const can be removed after the CMS adds the field to Games Services (CMS-5182)
  const isShowCollection = CASINO_TYPE.CASINO === casinoType;

  const {
    isCollections,
    collectionsNameTranslationKey = '',
    isCollectionsFeedEmpty
  } = useGeneralCollectionsInfoForFiltering({
    casinoType,
    selectedProviderId,
    selectedCategoryId: selectedCategory
  });

  const collectionsButtonTitle = isCollections
    ? t(collectionsNameTranslationKey)
    : t('casinoGames.collections.search.title');

  const providerButtonTitle = selectedProvider
    ? selectedProvider.providerName
    : t('casinoGames.provider.title');

  const handleOpenPopup = (popupName: string) => {
    setPopupsStatus((prevPopups) => ({
      ...prevPopups,
      [popupName]: !prevPopups[popupName]
    }));
  };

  const closePopup = () => {
    setPopupsStatus(initialPopupsState);
  };

  const {
    categories: allCategories,
    isCategoriesLoaded,
    handleCategorySelect
  } = useGetCategoriesList({ ...config, casinoType });

  const isCategoriesAndProvidersLoaded =
    isCategoriesLoaded && (IS_USE_PLEX_API ? isProvidersLoaded : true);

  useEffect(() => {
    // why this is effect needed - check comment in CasinoCategoriesSidebarContainer
    const sidebarContainer = document.getElementById('games-sidebar');

    if (!sidebarContainer) {
      return;
    }

    sidebarContainer.style.width = 'auto';
  }, []);

  return (
    <>
      <Box
        direction="column"
        className={clsx(styles.wrapper, isOpen && styles.openWrapper)}
      >
        {!isCategoriesAndProvidersLoaded ? (
          <Skelet />
        ) : (
          <>
            <Box className={clsx(styles.block, styles.navBlock)}>
              {showSearch && (
                <Box
                  className={clsx(styles.blockItem, styles.searchButton)}
                  onClick={() => {
                    handleOpenPopup(POPUP_TYPE.SEARCH_POPUP);
                  }}
                >
                  <Icon
                    size="l"
                    name="icons/general/state/search"
                    className={styles.blockItemIcon}
                  />

                  <AText
                    breed="B"
                    size="m"
                    className={styles.blockItemTitle}
                    overflow="ellipsis"
                  >
                    {t('casinoGames.search.button.title')}
                  </AText>
                </Box>
              )}
              <Box
                className={clsx([
                  styles.blockItem,
                  selectedProvider && styles.blockItemActive,
                  styles.providerButton
                ])}
                onClick={() => {
                  handleOpenPopup(POPUP_TYPE.PROVIDER_POPUP);
                }}
              >
                <Icon
                  size="l"
                  name="icons/nav_menu/provider"
                  className={styles.blockItemIcon}
                />

                <AText
                  breed="B"
                  size="m"
                  className={styles.blockItemTitle}
                  overflow="ellipsis"
                >
                  {providerButtonTitle}
                </AText>
              </Box>
              {isShowCollection && !isCollectionsFeedEmpty && (
                <Box
                  className={clsx([
                    styles.blockItem,
                    isCollections && styles.blockItemActive,
                    styles.providerButton
                  ])}
                  onClick={() => {
                    handleOpenPopup(POPUP_TYPE.COLLECTIONS_POPUP);
                  }}
                >
                  <Icon
                    size="l"
                    name="icons/general/collections"
                    className={styles.blockItemIcon}
                  />
                  <AText
                    breed="B"
                    size="m"
                    className={styles.blockItemTitle}
                    overflow="ellipsis"
                  >
                    {collectionsButtonTitle}
                  </AText>
                </Box>
              )}
            </Box>
            <Box className={clsx(styles.block, styles.categoriesBlock)}>
              <Box className={styles.categoriesOverflow}>
                {allCategories.map(({ id, isActive, label, logo }) => {
                  const actualLogo = logo || categoryLogos.default;

                  return (
                    <Box
                      key={`${id}-${label}`}
                      className={clsx(
                        styles.blockItem,
                        isActive && !isCollections && styles.blockItemActive
                      )}
                      onClick={() => handleCategorySelect(id)}
                    >
                      <Box className={styles.categoryImgWrapper}>
                        <img
                          className={styles.categoryImg}
                          alt=""
                          src={actualLogo} // active logo used ad lobby logo in another color
                        />
                      </Box>
                      <AText
                        breed="B"
                        size="m"
                        className={styles.blockItemTitle}
                      >
                        {label}
                      </AText>
                    </Box>
                  );
                })}
              </Box>

              <Box className={styles.footer}>
                <Box className={styles.footerBorderOne} />
                <Icon
                  size="m"
                  color="sm_accent_color_2"
                  name="icons/general/arrow_right_2"
                  onClick={() => setIsOpen(!isOpen)}
                  className={styles.footerIcon}
                />
                <Box className={styles.footerBorderTwo} />
              </Box>
            </Box>
          </>
        )}
      </Box>
      <ProvidersPopup
        isOpen={popupsStatus[POPUP_TYPE.PROVIDER_POPUP]}
        casinoType={casinoType}
        onClose={closePopup}
        showProvidersTags={showProvidersTags}
        showProviders={showProviders}
      />
      <SearchPopup
        isOpen={popupsStatus[POPUP_TYPE.SEARCH_POPUP]}
        casinoType={casinoType}
        onClose={closePopup}
        config={config}
      />
      <CollectionsPopup
        isOpen={popupsStatus[POPUP_TYPE.COLLECTIONS_POPUP]}
        casinoType={casinoType}
        onClose={closePopup}
      />
    </>
  );
};

export default CasinoCategoriesSidebar;
