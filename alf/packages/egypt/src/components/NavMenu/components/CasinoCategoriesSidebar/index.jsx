import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  CASINO_TYPE,
  GamesControlsZustandProvider,
  useCasinoSettings,
  useGamesFeed,
  useGetFeedName,
  useGetURLFilters,
  useLoadCasinoFeed,
  useLoadRecentlyPlayed,
  useProvidersData,
  WIDGET_TYPES
} from '@namespace/games';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useMatchPath } from '@namespace/router';
import { MenuItem } from '@namespace/wheel-of-fortune';
import { MENU_SKELETON_COUNT } from '../../../../constants';
import { useLoadCasinoCollectionData } from '../../../../libs/games';
import { CollectionsPopup } from '../../../../libs/games/components/CollectionsPopup';
import { GamePreviewPopup } from '../../../../libs/games/components/GamePreviewPopup';
import { ProvidersPopup } from '../../../../libs/games/components/ProvidersPopup';
import { SearchPopup } from '../../../../libs/games/components/SearchPopup';
import { GAMES_LIST_PAGE_SIZE } from '../../../../libs/games/constants';
import useGetCategoriesList from '../../../../libs/games/hooks/useGetCategoriesList';
import { HorizontalRule } from '../../common/HorizontalRule';
import { ItemsWrapper } from '../../common/ItemsWrapper';
import { NavItem } from '../../common/NavItem';
import { Skelet } from '../../common/Skelet';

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

export const CasinoCategoriesSidebar = ({ isMobileMenu = false }) => {
  const {
    casinoCategoriesSidebarConfig,
    wheelOfFortune = {},
    isCasinoSidebarOpenedByDefault = true,
    categoriesSkeletonCount = MENU_SKELETON_COUNT
  } = useOtherSettings();
  const { enabled: isWheelEnabled } = wheelOfFortune;
  const actualConfig = casinoCategoriesSidebarConfig;

  const {
    showProviders = false,
    showSearch = true,
    categoryLogos = {},
    showProvidersTags,
    casinoType
  } = actualConfig;
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);
  const { gamePreview, lobbyPageUrl } = useGeneralRoutes();
  const { pathname } = useLocation();
  const isGamePreview = pathname.startsWith(`/${casinoType}${gamePreview}`);
  useLoadCasinoFeed({
    feedNames: feedName,
    casinoType,
    condition: isMobileMenu || (!isMobileMenu && isGamePreview)
  });
  useLoadCasinoCollectionData({
    casinoType,
    condition: isMobileMenu || (!isMobileMenu && isGamePreview)
  });

  const isCasinoSidebarOpened = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.CASINO_SIDEBAR_OPENED,
    isCasinoSidebarOpenedByDefault
  );
  const { isMobile } = useDeviceStore();
  const [isOpen, setIsOpen] = useState(isCasinoSidebarOpened);
  const [popupsStatus, setPopupsStatus] = useState(initialPopupsState);

  const [selectedProviderId, selectedCategory] = useGetURLFilters(casinoType);
  const providersData = useProvidersData();
  const selectedProvider = providersData[selectedProviderId];
  const isLobbyFilteredCasinoGames = !isEmpty(
    useMatchPath([`${lobbyPageUrl}/:category`], {
      isReturnFullMatch: true
    })
  );

  const { collectionFeed: collectionsFeedName } = useCasinoSettings(casinoType);

  const collectionsFeed = useGamesFeed(collectionsFeedName) || {};
  const isCollections =
    selectedProviderId === WIDGET_TYPES.COLLECTIONS &&
    collectionsFeed?.categories?.data[selectedCategory];

  const isShowCollection = casinoType === CASINO_TYPE.CASINO;

  const isCollectionsFeedEmpty = isEmpty(collectionsFeed?.categories?.data);

  const collectionsButtonTitle = isCollections
    ? t(collectionsFeed?.categories?.data?.[selectedCategory]?.title)
    : t('casinoGames.collections.search.title');

  const providerButtonTitle = selectedProvider
    ? selectedProvider.providerName
    : t('casinoGames.provider.title');

  useLoadRecentlyPlayed(casinoType, {
    feedName,
    limit: GAMES_LIST_PAGE_SIZE,
    isShowRecentlyPlayedCategoryByDefault: true
  });

  const { categoriesById, isCategoriesLoaded, handleCategorySelect, getLink } =
    useGetCategoriesList({ ...actualConfig, casinoType });

  useEffect(() => {
    if (!isMobileMenu) {
      // why this is effect needed - check comment in CasinoCategoriesSidebarContainer
      const sidebarContainer = document.getElementById('games-sidebar');

      if (!sidebarContainer) {
        return;
      }

      document.getElementById('games-sidebar').style.width = 'auto';
    }
  }, [isMobileMenu]);

  const onSetIsOpen = (value) => {
    setIsOpen(value);
    setLocalStorageValue(LOCAL_STORAGE_KEYS.CASINO_SIDEBAR_OPENED, value);
  };

  const handleOpenPopup = (popupName) => {
    handleCategorySelect(popupName);
    setPopupsStatus((prevPopups) => ({
      ...prevPopups,
      [popupName]: !prevPopups[popupName]
    }));
  };

  const closePopup = () => {
    setPopupsStatus(initialPopupsState);
  };

  return (
    <GamesControlsZustandProvider>
      <Box
        direction="column"
        className={clsx(
          isMobileMenu && styles.mobileMenuWrapper,
          styles.wrapper,
          isOpen && styles.openWrapper,
          isMobileMenu && styles.openWrapperMobile
        )}
      >
        <Box className={styles.content} direction="column">
          <Box className={clsx(styles.block)}>
            {showSearch && (
              <Box
                gap="s"
                className={clsx(styles.blockItem, styles.searchButton)}
                onClick={() => {
                  handleOpenPopup(POPUP_TYPE.SEARCH_POPUP);
                }}
              >
                <Icon
                  size="s"
                  name="icons/general/state/search"
                  color="casino_menu_search_txt_default"
                  className={styles.blockItemIcon}
                />
                <AText
                  size="m"
                  className={styles.searchTitle}
                  overflow="ellipsis"
                >
                  {t('casinoGames.search.button.title')}
                </AText>
              </Box>
            )}
            {!isMobileMenu && (
              <Box className={clsx(styles.blockItem, styles.arrowButton)}>
                <AText
                  size="m"
                  breed="BU"
                  className={styles.arrowTitle}
                  overflow="ellipsis"
                  color="sm_txt_color_2"
                >
                  {t('casinoGames.casino.button.title')}
                </AText>
                <Icon
                  size="m"
                  color="txt_color_1"
                  name={`icons/general/action/${isOpen ? 'open' : 'hide'}`}
                  onClick={() => onSetIsOpen(!isOpen)}
                  className={styles.arrowIcon}
                />
              </Box>
            )}
          </Box>
          <ItemsWrapper isMobileMenu={isMobileMenu}>
            {!isCategoriesLoaded ? (
              <>
                <Skelet />
                {isShowCollection && <Skelet />}
              </>
            ) : (
              <>
                <NavItem
                  isOpen={isOpen}
                  isActive={selectedProvider}
                  key="provider-button"
                  onClick={() => {
                    handleOpenPopup(POPUP_TYPE.PROVIDER_POPUP);
                  }}
                  logo="/minio/games/categories-icons/providers.svg"
                  label={providerButtonTitle}
                />
                {collectionsFeedName &&
                  isShowCollection &&
                  !isCollectionsFeedEmpty && (
                    <NavItem
                      isOpen={isOpen}
                      isActive={isCollections}
                      key="themes-button"
                      onClick={() => {
                        handleOpenPopup(POPUP_TYPE.COLLECTIONS_POPUP);
                      }}
                      logo="/minio/games/categories-icons/themes.svg"
                      label={collectionsButtonTitle}
                    />
                  )}
              </>
            )}
            <HorizontalRule />
            <Box direction="column" gap="xs">
              {!isCategoriesLoaded
                ? Array.from({ length: categoriesSkeletonCount }).map(
                    (_, index) => (
                      <Skelet key={`category-skeleton-${index + 1}`} />
                    )
                  )
                : Object.values(categoriesById).map(({ id: categoryId }) => {
                    if (isWheelEnabled && categoryId === 'fortuneWheel') {
                      return <MenuItem key={categoryId} collapsed={!isOpen} />;
                    }

                    if (!categoriesById[categoryId]) {
                      return null;
                    }

                    const { isActive, label, logo } =
                      categoriesById[categoryId];

                    return (
                      <NavItem
                        isOpen={isOpen}
                        key={`${categoryId}-${label}`}
                        isActive={isActive && !isLobbyFilteredCasinoGames}
                        onClick={() => handleCategorySelect(categoryId)}
                        link={getLink(categoryId)}
                        logo={
                          logo ||
                          categoryLogos[categoryId] ||
                          categoryLogos.default
                        }
                        label={label}
                      />
                    );
                  })}
            </Box>
          </ItemsWrapper>
        </Box>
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
        config={actualConfig}
      />
      {isMobile && <GamePreviewPopup />}
      <CollectionsPopup
        isOpen={popupsStatus[POPUP_TYPE.COLLECTIONS_POPUP]}
        casinoType={casinoType}
        onClose={closePopup}
        isCasinoCollections={true}
      />
    </GamesControlsZustandProvider>
  );
};
