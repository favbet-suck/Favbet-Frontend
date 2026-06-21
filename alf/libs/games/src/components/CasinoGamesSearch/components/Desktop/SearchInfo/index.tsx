import { useMemo } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useCategories, useProvidersData } from '../../../../../store';
import BreadCrumbsList from './BreadCrumbsList';

import styles from './index.module.css';

const SearchInfo = ({
  gamesAmount = 0,
  selectedProviders,
  selectedCategories,
  onApplyClickProviders,
  onApplyClickCategories,
  resetAllFilters,
  providersFilter,
  categoriesFilter,
  feedName
}: {
  gamesAmount?: number;
  selectedProviders: string[];
  selectedCategories: string[];
  onApplyClickProviders: (selected: string[]) => void;
  onApplyClickCategories: (selected: string[]) => void;
  resetAllFilters: () => void;
  providersFilter: string[];
  categoriesFilter: string[];
  feedName: string;
}) => {
  const { t } = useI18n();
  const categories = useCategories(feedName);
  const providers = useProvidersData();

  const selectedProvidersWithNames = selectedProviders.map((provider) => ({
    name: providers[provider].providerName,
    id: provider
  }));

  const selectedCategoriesWithNames = useMemo(
    () =>
      selectedCategories.map((category) => {
        const found = categories.find(({ id }) => category === id);
        return {
          name: found?.title ?? '',
          id: category
        };
      }),
    [categories, selectedCategories]
  );

  return (
    <Box
      className={styles.searchInfoBlock}
      direction="column"
      data-role="search-info-block"
    >
      <AText
        breed="BU"
        size="l"
        color="txt_color_3"
        data-role="search-info-title"
      >
        {`${t('web.games.search.found')}: ${gamesAmount} ${t(
          'web.games.search.found.games'
        )}`}
      </AText>
      {(!!selectedProviders.length || !!selectedCategories.length) && (
        <Box
          align="center"
          direction="row"
          className={styles.breadCrumbsWrapper}
          data-role="breadcrumbs-wrapper"
        >
          {!!selectedProviders.length && (
            <BreadCrumbsList
              onApplyClick={onApplyClickProviders}
              title={t('web.games.search.filters.providers')}
              selectedItemsList={selectedProvidersWithNames}
              filter={providersFilter}
            />
          )}
          {!!selectedCategories.length && (
            <BreadCrumbsList
              onApplyClick={onApplyClickCategories}
              title={t('web.games.search.filters.categories')}
              selectedItemsList={selectedCategoriesWithNames}
              filter={categoriesFilter}
            />
          )}
          <Button
            date-role="c-search-modal-breadCrumb-reset"
            intent="quaternary"
            onClick={resetAllFilters}
            className={styles.resetAllButton}
          >
            <AText
              breed="BU"
              size="l"
              date-role="c-search-modal-breadCrumb-reset-text"
            >
              {t('web.games.search.filters.reset.all')}
            </AText>
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default SearchInfo;
