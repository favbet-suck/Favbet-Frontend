import React, { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import {
  useGeneralRoutes,
  useIsComponentStillOnItsPage,
  useOtherSettings
} from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { ErrorPage as DefaultErrorPage } from '@namespace/layout/src/components/Page/ErrorPage/connector';
import {
  FAVORITE_CATEGORY,
  GAMES_LIST_PAGE_SIZE,
  IS_USE_PLEX_API,
  RECOMMENDED_CATEGORY,
  ROWS_WITH_GAMES
} from '../../constants';
import {
  useGamesFilterAndPagination,
  useGetCasinoLobbyConfigs,
  useGetFeedName,
  useGetURLFilters,
  useLogFilteredGamesPage
} from '../../hooks';
import {
  useCategory,
  useExcludedActiveBonusGamesList,
  useGamesData,
  useProvider
} from '../../store';
import { IGameWithPlaceholder } from '../../types';
import { gamesPlaceholder, getGames } from '../../utils';
import { CasinoBreadCrumbs } from '../CasinoBreadCrumbs';
import CasinoLiveRtpSection from '../CasinoLiveRtpSection';
import CasinoProviderSection from '../CasinoProviderSection';
import GamesSection from '../GamesSection';
import NotFoundFavorites from '../NotFoundFavorites';
import { IFilteredCasinoGamesProps } from './types';

const GamesFetching = ({ config }: IFilteredCasinoGamesProps) => {
  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

  return (
    <GamesSection
      config={config}
      title="Casino"
      viewAll={null}
      games={gamesPlaceholder as IGameWithPlaceholder[]}
      excludedBonusGamesList={excludedBonusGamesList}
      kind={
        IS_USE_PLEX_API
          ? ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION
          : ROWS_WITH_GAMES.ALL
      }
    />
  );
};

const FilteredCasinoGames: React.FC<IFilteredCasinoGamesProps> = ({
  config
}) => {
  const { casinoType, favoritesPlaceholderImage } = config;
  const gamesData = useGamesData();
  const feedName = useGetFeedName(casinoType);
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const {
    title: categoryTitle,
    id: categoryId = '',
    instantGames = []
  } = useCategory(selectedCategory, feedName) ?? {};
  const providersId = useProvider(selectedProvider).id;
  const isFavoriteCategory = selectedCategory === FAVORITE_CATEGORY.id;
  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();
  const checkIsComponentStillOnItsPage = useIsComponentStillOnItsPage();
  const isOnPage = checkIsComponentStillOnItsPage();
  const { home } = useGeneralRoutes();
  const otherSettings = useOtherSettings();
  const {
    isCasinoPaginationEnabled = false,
    casinoBreadCrumbs,
    page404Config
  } = otherSettings;
  const page404Type = page404Config?.casino;
  const { areCustomGamesSizesOnLobby } = useGetCasinoLobbyConfigs();

  const {
    page,
    handlePageChange,
    games: filteredGames,
    isAllGamesLoaded,
    isFiltered,
    filteredMultiSectionGames,
    isLoading
  }: ReturnType<typeof useGamesFilterAndPagination> & {
    isAllGamesLoaded?: boolean;
    isLoading?: boolean;
  } = useGamesFilterAndPagination({
    casinoType,
    provider: selectedProvider,
    category: selectedCategory,
    pageSize: GAMES_LIST_PAGE_SIZE,
    isPaginationEnabled: isCasinoPaginationEnabled,
    catchAll: true
  });

  const { t } = useI18n();
  const categoryWideGames = useMemo(() => {
    if (areCustomGamesSizesOnLobby) {
      return [];
    }
    return getGames(instantGames, gamesData);
  }, [instantGames.join(''), gamesData, areCustomGamesSizesOnLobby]);

  useLogFilteredGamesPage({
    selectedCategory,
    selectedProvider,
    casinoType
  });

  let actualCategoryTitle = categoryTitle;
  let actualCategoryId = categoryId;

  if (isFavoriteCategory) {
    actualCategoryTitle = t(FAVORITE_CATEGORY.title);
    actualCategoryId = FAVORITE_CATEGORY.id;
  }
  if (selectedCategory === RECOMMENDED_CATEGORY.id) {
    actualCategoryTitle = t(RECOMMENDED_CATEGORY.title);
    actualCategoryId = RECOMMENDED_CATEGORY.id;
  }

  const isInvalidCategory =
    !isLoading && !isEmpty(selectedCategory) && !categoryId;
  const isInvalidProvider =
    !isLoading && isEmpty(selectedProvider) && !providersId;

  if (!isFiltered && !isInvalidCategory && !isInvalidProvider) {
    return (
      <GamesSection
        config={config}
        title="Casino"
        viewAll={null}
        games={gamesPlaceholder as IGameWithPlaceholder[]}
        excludedBonusGamesList={excludedBonusGamesList}
        kind={
          IS_USE_PLEX_API
            ? ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION
            : ROWS_WITH_GAMES.ALL
        }
      />
    );
  }

  if (
    isLoading ||
    !isEmpty(filteredGames) ||
    !isEmpty(filteredMultiSectionGames)
  ) {
    if (selectedProvider) {
      return (
        <CasinoProviderSection
          config={config}
          games={filteredGames}
          excludedBonusGamesList={excludedBonusGamesList}
          isPaginationEnabled={isCasinoPaginationEnabled}
          {...(IS_USE_PLEX_API
            ? {
                isPlexAllGamesLoaded: isAllGamesLoaded,
                kind: ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION,
                isPlexLoading: isLoading
              }
            : {
                kind: ROWS_WITH_GAMES.ALL
              })}
          page={page}
          handlePageChange={handlePageChange}
          collectionName={selectedCategory}
        />
      );
    }

    if (!isEmpty(filteredMultiSectionGames)) {
      return (
        <>
          <CasinoLiveRtpSection
            config={config}
            categoryName={actualCategoryId}
            title={actualCategoryTitle}
            gamesSections={filteredMultiSectionGames}
            excludedBonusGamesList={excludedBonusGamesList}
            feedName={feedName}
          />
          <CasinoBreadCrumbs
            casinoType={casinoType}
            customCrumbs={[
              {
                label: actualCategoryTitle || ''
              }
            ]}
          />
        </>
      );
    }

    if (actualCategoryId) {
      return (
        <>
          <GamesSection
            config={config}
            categoryName={actualCategoryId}
            title={actualCategoryTitle}
            {...(IS_USE_PLEX_API
              ? {
                  isPlexAllGamesLoaded: isAllGamesLoaded,
                  kind: ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION,
                  isPlexLoading: isLoading
                }
              : {
                  kind: ROWS_WITH_GAMES.ALL
                })}
            page={page}
            games={filteredGames}
            instaGames={categoryWideGames}
            handlePageChange={handlePageChange}
            excludedBonusGamesList={excludedBonusGamesList}
            isPaginationEnabled={isCasinoPaginationEnabled}
          />
          <CasinoBreadCrumbs
            casinoType={casinoType}
            customCrumbs={
              actualCategoryId ===
              casinoBreadCrumbs.casinoLobbySecondLevelCategoryId
                ? []
                : [
                    {
                      label: actualCategoryTitle || ''
                    }
                  ]
            }
          />
        </>
      );
    }
  }

  if (isFavoriteCategory) {
    return (
      <NotFoundFavorites
        favoritesPlaceholderImage={favoritesPlaceholderImage}
      />
    );
  }

  return isOnPage ? (
    <DefaultErrorPage
      errorCode="404"
      image={page404Type?.images}
      text={t(page404Type?.text) || t('404page.pageNotFound')}
      link={page404Type?.buttonLink || home}
      buttonText={t(page404Type?.buttonText) || t('404page.home')}
    />
  ) : null;
};

const FilteredCasinoGamesWithFetching = ({
  config,
  isFetching
}: IFilteredCasinoGamesProps) => {
  if (isFetching) {
    return <GamesFetching config={config} />;
  }

  return <FilteredCasinoGames config={config} />;
};

export default FilteredCasinoGamesWithFetching;
