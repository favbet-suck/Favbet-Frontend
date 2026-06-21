import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { throttle } from 'lodash-es';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  DESKTOP_HEADER_HEIGHT,
  HEADER_HEIGHT,
  REDIRECT_PARAM,
  useFixScroll
} from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  CASINO_MIN_PROVIDERS,
  CollectionsModal,
  FAVORITE_CATEGORY,
  GamesSearchModal,
  ProvidersSearchModal,
  RECOMMENDED_CATEGORY,
  useGetCasinoCategoryFavorite,
  useGetCasinoRecommendedCategory,
  useGetFeedName,
  useGetIsEmptyLiveRtpCategory,
  useGetIsLobbyPage,
  useGetURLFilters,
  useModal
} from '@namespace/games';
import { scrollToElement, usePrevious } from '@namespace/helpers';
import { LocalizedRedirect, useI18n } from '@namespace/i18n';
import { useNativeAppStore } from '@namespace/native-app';
import { useHistory } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { IFiltersProps } from '../types';
import { CategoriesSlider } from './CategoriesSlider';
import SearchFiltersDesktop from './SearchFiltersDesktop';

import styles from './index.module.css';

const getUrl = (
  lobbyPageUrl: string,
  selectedCategory?: string,
  selectedProvider?: string
) => {
  let url = lobbyPageUrl;

  if (selectedCategory) {
    url = `${lobbyPageUrl}/${selectedCategory}`;
  } else if (selectedProvider) {
    url = `${lobbyPageUrl}/${selectedProvider}/all`;
  }

  return url;
};

const Filters = memo<IFiltersProps>(
  ({
    lobbyPageUrl,
    categories: categoriesFromResponse,
    providersIds = [],
    config,
    casinoType
  }) => {
    const containerRef = useRef(null);
    const ref = useRef<HTMLDivElement | null>(null);
    const {
      showProviders = false,
      showSearch = true,
      showFavoritesCategory = true,
      showRecommendedCategory = false,
      showLobbyCategory = true,
      categoryLogos,
      showProvidersTags
    } = config;
    const { visibleMobileBanner } = useNativeAppStore();
    const feedName = useGetFeedName(casinoType);
    const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
    const { isDesktop }: { isDesktop?: boolean } = useDeviceStore();
    const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
    const [isProvidersOpened, setIsProvidersOpened] = useState(false);
    const { t } = useI18n();
    const { push } = useHistory();
    const { login } = useGeneralRoutes();
    const { casinoDynamicCategoriesIds = {}, casinoSearchBottomCategory = {} } =
      useOtherSettings();
    const favoriteCategory = useGetCasinoCategoryFavorite({
      showFavoritesCategory,
      lobbyPageUrl,
      logo: categoryLogos?.favorites,
      logoActive: categoryLogos?.favoritesActive
    });
    const recommendedCategory = useGetCasinoRecommendedCategory({
      showRecommendedCategory,
      lobbyPageUrl,
      logo: categoryLogos?.recommended,
      logoActive: categoryLogos?.recommendedActive,
      casinoType,
      feedName
    });
    const [sticky, setSticky] = useState(false);
    const prevSelectedCategory = usePrevious(selectedCategory);

    const headerHeight = isDesktop ? DESKTOP_HEADER_HEIGHT : HEADER_HEIGHT;
    const siteTotalHeaderHeight = visibleMobileBanner
      ? 60 + headerHeight // 60 it's mobile banner height
      : headerHeight;
    const redirectToFavoritesUrl = `${login}?${REDIRECT_PARAM}${lobbyPageUrl}/${FAVORITE_CATEGORY.id}`;
    const { liveRtp: liveRtpCategoryId } = casinoDynamicCategoriesIds;

    const actualIsProvidersShown =
      showProviders && providersIds.length >= CASINO_MIN_PROVIDERS;

    const isLobby = useGetIsLobbyPage(casinoType);
    const isEmptyLiveRtpCategory = useGetIsEmptyLiveRtpCategory(feedName);

    const lobbyCategory = showLobbyCategory
      ? [
          {
            id: '',
            title: t('games.home'),
            isActive: !selectedCategory,
            logo: categoryLogos?.lobby,
            logoActive: categoryLogos?.lobbyActive
          }
        ]
      : [];

    const allCategories = useMemo(
      () =>
        [
          ...lobbyCategory,
          ...favoriteCategory,
          ...recommendedCategory,
          ...categoriesFromResponse
        ]
          .map(({ id, logo, logoActive, ...item }) => ({
            label: 'title' in item ? t(item.title) : '',
            id,
            logo,
            logoActive,
            isActive:
              ('isActive' in item && !!item.isActive) || selectedCategory === id
          }))
          .filter((category) => {
            return !(
              category.id === liveRtpCategoryId && isEmptyLiveRtpCategory
            );
          }),
      [
        selectedCategory,
        favoriteCategory,
        recommendedCategory,
        categoriesFromResponse,
        t,
        liveRtpCategoryId,
        isEmptyLiveRtpCategory
      ]
    );

    const {
      isOpen: isDisplayGamesSearchModal,
      openModal: openGamesSearchModal,
      closeModal: closeGamesSearchModal
    } = useModal();

    const {
      isOpen: isDisplayProvidersSearchModal,
      openModal: openProvidersSearchModal,
      closeModal: closeProvidersSearchModal
    } = useModal();

    const {
      isOpen: isDisplayCollectionsModal,
      openModal: openCollectionsModal,
      closeModal: closeCollectionsModal
    } = useModal();

    const handleCloseCollectionsModal = () => {
      closeCollectionsModal();
      if (sticky && ref?.current) {
        scrollToElement(ref?.current, 'auto', 0);
      }
    };

    useEffect(() => {
      const scrollPadding = isDesktop ? 12 : 0;

      // scroll to filter bar after a change of provider / category
      if (
        (selectedProvider ||
          selectedCategory ||
          (!selectedCategory && prevSelectedCategory && isLobby)) &&
        sticky &&
        ref?.current
      ) {
        scrollToElement(ref?.current, 'auto', scrollPadding, 200);
      }
    }, [selectedProvider, selectedCategory, isDesktop]);

    const handleCategorySelect = useCallback(
      (category: string) => {
        logAction(LOG_ACTIONS.CASINO_CATEGORIES, {
          Category: category
        });
        if (
          userInfoLoaded &&
          !isLoggedIn &&
          category === FAVORITE_CATEGORY.id
        ) {
          push(redirectToFavoritesUrl);
        } else {
          const url = !category
            ? lobbyPageUrl
            : getUrl(lobbyPageUrl, category, selectedProvider);
          push(url);

          if (sticky && ref?.current) {
            scrollToElement(ref?.current, 'auto', 0);
          }
        }
      },
      [
        lobbyPageUrl,
        push,
        redirectToFavoritesUrl,
        isLoggedIn,
        selectedProvider,
        sticky
      ]
    );

    const handleProviderFilterToggle = () => {
      setIsProvidersOpened(!isProvidersOpened);
      closeProvidersSearchModal();
      if (sticky && ref?.current) {
        scrollToElement(ref?.current, 'auto', 0);
      }
    };

    useFixScroll(
      'providerFilterDropdown',
      containerRef,
      Boolean(isProvidersOpened && !isDesktop)
    );

    const checkPosition = useCallback(
      throttle(() => {
        if (!ref.current) {
          return;
        }

        requestAnimationFrame(() => {
          const rectTop = ref.current?.getBoundingClientRect().top || 0;

          if (rectTop <= siteTotalHeaderHeight && !sticky) {
            setSticky(true);
          } else if (rectTop > siteTotalHeaderHeight && sticky) {
            setSticky(false);
          }
        });
      }, 100),
      [sticky, siteTotalHeaderHeight]
    );

    useEffect(() => {
      checkPosition();
      window.addEventListener('scroll', checkPosition);
      return () => window.removeEventListener('scroll', checkPosition);
    }, [checkPosition]);

    if (
      userInfoLoaded &&
      !isLoggedIn &&
      selectedCategory === FAVORITE_CATEGORY.id
    ) {
      return <LocalizedRedirect to={redirectToFavoritesUrl} />;
    }
    if (
      userInfoLoaded &&
      !isLoggedIn &&
      selectedCategory === RECOMMENDED_CATEGORY.id
    ) {
      return <LocalizedRedirect to={lobbyPageUrl} />;
    }

    return (
      <>
        <Box
          direction="column"
          data-role="filter-wrapper"
          ref={ref}
          className={`${styles.filterWrapper} ${
            isDesktop ? styles.filterWrapperPadding : ''
          }`}
        >
          <Box
            direction="column"
            className={`${sticky && !isDesktop ? styles.mobileSticky : ''} ${
              sticky && isDesktop ? styles.desktopSticky : ''
            } ${sticky && visibleMobileBanner && styles.stickyDoubleHeader}`}
          >
            <Box className={styles.filters}>
              <SearchFiltersDesktop
                openGamesSearchModal={openGamesSearchModal}
                actualIsProvidersShown={actualIsProvidersShown}
                openProvidersSearchModal={openProvidersSearchModal}
                openCollectionsModal={openCollectionsModal}
                showSearch={showSearch}
                casinoType={casinoType}
              />

              <Box className={styles.items}>
                <CategoriesSlider
                  data-role="casino-categories"
                  onChange={handleCategorySelect}
                  items={allCategories}
                  defaultItemLogo={categoryLogos?.default}
                  defaultItemLogoActive={categoryLogos?.defaultActive}
                />
              </Box>
            </Box>
          </Box>
        </Box>

        {isDisplayGamesSearchModal && (
          <GamesSearchModal
            feedName={feedName}
            onClose={closeGamesSearchModal}
            casinoSearchBottomCategory={casinoSearchBottomCategory}
          />
        )}

        {isDisplayCollectionsModal && (
          <CollectionsModal
            onClose={handleCloseCollectionsModal}
            casinoType={casinoType}
          />
        )}

        {isDisplayProvidersSearchModal && (
          <ProvidersSearchModal
            selectedProvider={selectedProvider}
            providersIds={providersIds}
            casinoType={casinoType}
            onToggle={handleProviderFilterToggle}
            showProvidersTags={showProvidersTags}
            onClose={closeProvidersSearchModal}
          />
        )}
      </>
    );
  }
);

export default Filters;
