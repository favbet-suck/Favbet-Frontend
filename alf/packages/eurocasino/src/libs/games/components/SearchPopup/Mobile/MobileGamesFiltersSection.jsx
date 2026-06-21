import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { FILTER_TYPES } from '@namespace/games';
import { scrollTo } from '@namespace/helpers';
import { useAddSearchParams } from '@namespace/router';
import { GamesSearchCategoriesFilter } from './CategoriesFilter';
import { GamesSearchProvidersFilter } from './ProvidersFilter';

export const MobileGamesFiltersSection = ({
  feedName,
  isFeedLoaded,
  filterData,
  withCategoriesFilter,
  withProvidersFilter,
  onDrawerStateChange
}) => {
  const { gamesFilterConfig = {} } = useOtherSettings();
  const { isUseSeparateSearchPageForMobile } = gamesFilterConfig;
  const { filterState, applyFilter, resetFilter } = filterData;
  const addSearchParams = useAddSearchParams();

  return (
    <Box data-role="games-filters-container" gap="s" margin="0 0 m 0">
      {withProvidersFilter && (
        <GamesSearchProvidersFilter
          feedName={feedName}
          onApplyClick={(selectedProviders) => {
            applyFilter(FILTER_TYPES.PROVIDERS, selectedProviders);
            scrollTo();
            if (isUseSeparateSearchPageForMobile) {
              addSearchParams({
                providers: selectedProviders,
                page: 1
              });
            }
          }}
          onResetClick={() => {
            resetFilter(FILTER_TYPES.PROVIDERS);
            scrollTo();
            if (isUseSeparateSearchPageForMobile) {
              addSearchParams({
                providers: undefined,
                page: 1
              });
            }
          }}
          selectedProviders={filterState.providers}
          isLoading={!isFeedLoaded}
          onDrawerStateChange={onDrawerStateChange}
        />
      )}
      {withCategoriesFilter && (
        <GamesSearchCategoriesFilter
          feedName={feedName}
          onApplyClick={(selectedCategories) => {
            applyFilter(FILTER_TYPES.CATEGORIES, selectedCategories);
            scrollTo();
            if (isUseSeparateSearchPageForMobile) {
              addSearchParams({
                categories: selectedCategories,
                page: 1
              });
            }
          }}
          onResetClick={() => {
            resetFilter(FILTER_TYPES.CATEGORIES);
            scrollTo();
            if (isUseSeparateSearchPageForMobile) {
              addSearchParams({
                categories: undefined,
                page: 1
              });
            }
          }}
          selectedCategories={filterState.categories}
          isLoading={!isFeedLoaded}
          onDrawerStateChange={onDrawerStateChange}
        />
      )}
    </Box>
  );
};
