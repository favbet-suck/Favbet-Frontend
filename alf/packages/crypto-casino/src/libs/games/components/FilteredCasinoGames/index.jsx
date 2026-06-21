import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { Meta } from '@namespace/common';
import {
  FAVORITE_CATEGORY,
  gamesPlaceholder,
  RECENTLY_PLAYED_CATEGORY,
  RECOMMENDED_CATEGORY,
  ROWS_WITH_GAMES,
  useCategory,
  useGamesControlsZustandCtxStore,
  useGamesFilterAndPagination,
  useGetFeedName,
  useGetURLFilters
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { ErrorPage } from '@namespace/layout/src/components/Page/ErrorPage/connector';
import { GAMES_LIST_PAGE_SIZE } from '../../constants';
import CasinoLiveRtpSection from '../CasinoLiveRtpSection';
import { CasinoProviderSection } from '../CasinoProviderSection';
import { GamesSection } from '../GamesSection';
import { NotFoundFavorites } from '../NotFoundFavorites';
import { NotFoundRecentlyPlayed } from '../NotFoundRecentlyPlayed';

import styles from './index.module.css';

const FilteredCasinoGames = ({ config, isFetching, disableTitle }) => {
  const { casinoType } = config;
  const feedName = useGetFeedName(casinoType);
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);

  const controls = useGamesControlsZustandCtxStore();

  const { title: categoryTitle, id: categoryId } =
    useCategory(selectedCategory, feedName) || {};
  const isFavoriteCategory = selectedCategory === FAVORITE_CATEGORY.id;
  const isRecentlyPlayedCategory =
    selectedCategory === RECENTLY_PLAYED_CATEGORY.id;

  const { t } = useI18n();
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
    isPaginationEnabled: isCasinoPaginationEnabled,
    isURLPagination: false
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
  if (isRecentlyPlayedCategory) {
    actualCategoryTitle = t(RECENTLY_PLAYED_CATEGORY.title);
    actualCategoryId = RECENTLY_PLAYED_CATEGORY.id;
  }

  if (disableTitle) {
    actualCategoryTitle = null;
  }

  if (isFetching || !isFiltered) {
    return (
      <GamesSection
        config={config}
        classNames={{ sectionClassName: styles.sectionClassName }}
        title={disableTitle ? '' : 'Casino'}
        viewAll={null}
        kind={ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION}
        games={gamesPlaceholder}
        controls={controls}
      />
    );
  }

  if (
    !isEmpty(filteredGames) ||
    !isEmpty(filteredMultiSectionGames) ||
    !isFiltered
  ) {
    if (selectedProvider) {
      return (
        <CasinoProviderSection
          config={config}
          isPlexAllGamesLoaded={isAllGamesLoaded}
          kind={ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION}
          games={filteredGames}
          isPlexLoading={isLoading}
          isPaginationEnabled={isCasinoPaginationEnabled}
          handlePageChange={handlePageChange}
          page={page}
        />
      );
    }

    if (!isEmpty(filteredMultiSectionGames)) {
      return (
        <CasinoLiveRtpSection
          config={config}
          categoryName={actualCategoryId}
          title={actualCategoryTitle}
          gamesSections={filteredMultiSectionGames}
          feedName={feedName}
        />
      );
    }

    if (actualCategoryId) {
      return (
        <>
          <Meta replacers={[t(actualCategoryTitle || categoryTitle)]} />
          <GamesSection
            config={config}
            classNames={{ sectionClassName: styles.sectionClassName }}
            categoryName={actualCategoryId}
            title={actualCategoryTitle}
            place="Category"
            isPlexAllGamesLoaded={isAllGamesLoaded}
            kind={ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION}
            games={filteredGames}
            isPlexLoading={isLoading}
            isPaginationEnabled={isCasinoPaginationEnabled}
            handlePageChange={handlePageChange}
            page={page}
          />
        </>
      );
    }

    return null;
  }

  if (isFavoriteCategory) {
    return <NotFoundFavorites />;
  }

  if (isRecentlyPlayedCategory) {
    return <NotFoundRecentlyPlayed />;
  }

  return (
    <ErrorPage
      errorCode="404"
      classNames={{
        pageWrapper: styles.pageWrapper
      }}
    />
  );
};

export default FilteredCasinoGames;
