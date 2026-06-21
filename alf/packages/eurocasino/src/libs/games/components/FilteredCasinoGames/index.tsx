import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  FAVORITE_CATEGORY,
  gamesPlaceholder,
  getGames,
  IS_USE_PLEX_API,
  RECENTLY_PLAYED_CATEGORY,
  RECOMMENDED_CATEGORY,
  ROWS_WITH_GAMES,
  useCategory,
  useExcludedActiveBonusGamesList,
  useGamesData,
  useGamesFilterAndPagination,
  useGetFeedName,
  useGetURLFilters
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { GAMES_LIST_PAGE_SIZE } from '../../constants';
import CasinoLiveRtpSection from '../CasinoLiveRtpSection';
import { CasinoProviderSection } from '../CasinoProviderSection';
import { GamesSection } from '../GamesSection';
import NotFoundFavorites from '../NotFoundFavorites';
import { NotFoundCategory } from './NotFoundCategory';
import { FilteredCasinoGamesProps } from './types';

const GamesFetching = ({ config }: FilteredCasinoGamesProps) => {
  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

  return (
    <GamesSection
      config={config}
      title="Casino"
      games={gamesPlaceholder}
      excludedBonusGamesList={excludedBonusGamesList}
      kind={
        IS_USE_PLEX_API
          ? ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION
          : ROWS_WITH_GAMES.ALL
      }
    />
  );
};

const FilteredCasinoGames = ({
  controls = {},
  config
}: FilteredCasinoGamesProps) => {
  const { casinoType } = config;
  const gamesData = useGamesData();
  const feedName = useGetFeedName(casinoType);
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const {
    title: categoryTitle,
    id: categoryId,
    instantGames = []
  } = useCategory(selectedCategory, feedName) || {};
  const isFavoriteCategory = selectedCategory === FAVORITE_CATEGORY.id;
  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

  const { t } = useI18n();

  const categoryWideGames = useMemo(
    () => getGames(instantGames, gamesData),
    [instantGames.join(''), gamesData]
  );
  const otherSettings = useOtherSettings();
  const { isCasinoPaginationEnabled = false } = otherSettings;

  const {
    page,
    handlePageChange,
    games: filteredGames,
    isAllGamesLoaded,
    isFiltered,
    filteredMultiSectionGames,
    isLoading
  } = useGamesFilterAndPagination({
    casinoType,
    provider: selectedProvider,
    category: selectedCategory,
    pageSize: GAMES_LIST_PAGE_SIZE,
    isPaginationEnabled: isCasinoPaginationEnabled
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
  if (selectedCategory === RECENTLY_PLAYED_CATEGORY.id) {
    actualCategoryTitle = t(RECENTLY_PLAYED_CATEGORY.title);
    actualCategoryId = RECENTLY_PLAYED_CATEGORY.id;
  }

  if (!isFiltered) {
    return (
      <GamesSection
        config={config}
        title="Casino"
        games={gamesPlaceholder}
        excludedBonusGamesList={excludedBonusGamesList}
        controls={controls}
      />
    );
  }

  if (!isEmpty(filteredMultiSectionGames)) {
    return (
      <CasinoLiveRtpSection
        config={config}
        categoryName={actualCategoryId || ''}
        title={actualCategoryTitle}
        gamesSections={filteredMultiSectionGames}
        excludedBonusGamesList={excludedBonusGamesList}
        feedName={feedName}
      />
    );
  }

  if (filteredGames?.length) {
    if (selectedProvider) {
      return (
        <CasinoProviderSection
          config={config}
          {...(IS_USE_PLEX_API
            ? {
                isPlexAllGamesLoaded: isAllGamesLoaded,
                kind: ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION,
                games: filteredGames,
                isPlexLoading: isLoading
              }
            : {
                kind: ROWS_WITH_GAMES.ALL,
                games: filteredGames
              })}
          page={page}
          handlePageChange={handlePageChange}
          excludedBonusGamesList={excludedBonusGamesList}
          isPaginationEnabled={isCasinoPaginationEnabled}
        />
      );
    }

    if (actualCategoryId) {
      return (
        <GamesSection
          config={config}
          categoryName={actualCategoryId}
          title={actualCategoryTitle}
          {...(IS_USE_PLEX_API
            ? {
                isPlexAllGamesLoaded: isAllGamesLoaded,
                kind: ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION,
                games: filteredGames,
                isPlexLoading: isLoading
              }
            : {
                kind: ROWS_WITH_GAMES.ALL,
                games: filteredGames
              })}
          page={page}
          wideGames={categoryWideGames}
          handlePageChange={handlePageChange}
          excludedBonusGamesList={excludedBonusGamesList}
          isPaginationEnabled={isCasinoPaginationEnabled}
        />
      );
    }

    return null;
  }

  if (isFavoriteCategory) {
    return <NotFoundFavorites casinoType={casinoType} />;
  }

  return <NotFoundCategory />;
};

const FilteredCasinoGamesWithFetching = ({
  config,
  isFetching,
  controls
}: FilteredCasinoGamesProps) => {
  if (isFetching) {
    return <GamesFetching config={config} />;
  }

  return <FilteredCasinoGames config={config} controls={controls} />;
};

export default FilteredCasinoGamesWithFetching;
