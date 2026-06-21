import { useMemo } from 'react';
import PropTypes from 'prop-types';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useCategories, useProvidersData } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import BreadCrumbsList from './BreadCrumbsList';

import styles from './index.module.css';

const SearchInfo = ({
  gamesAmount = 0,
  selectedProviders,
  selectedCategories,
  onApplyClickProviders,
  onApplyClickCategories,
  resetAllFilters,
  onFilterItemClick,
  providersFilter,
  categoriesFilter,
  feedName,
  isFilterFilled
}) => {
  const { t } = useI18n();
  const categories = useCategories(feedName);
  const providers = useProvidersData();
  const { isDesktop } = useDeviceStore();

  const selectedProvidersWithNames = selectedProviders?.map((provider) => ({
    name: providers[provider].providerName,
    id: provider
  }));

  const selectedCategoriesWithNames = useMemo(
    () =>
      selectedCategories?.map((category) => {
        const { title } = categories.find(({ id }) => category === id);
        return {
          name: title,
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
      <Box align="center" justify="between">
        <AText
          breed="B"
          color="txt_color_1"
          className={styles.title}
          data-role="search-info-title"
        >
          {`${t('web.games.search.found')}: ${gamesAmount} ${t(
            'web.games.search.found.games'
          )}`}
        </AText>

        {isFilterFilled && !isDesktop && (
          <Button
            date-role="c-search-modal-breadCrumb-reset"
            intent="primary"
            actionType="color2"
            size="s"
            onClick={resetAllFilters}
            className={styles.resetAllButton}
          >
            <AText size="xs" date-role="c-search-modal-breadCrumb-reset-text">
              {t('web.games.search.filters.reset.all')}
            </AText>
          </Button>
        )}
      </Box>
      {(!!selectedProviders?.length || !!selectedCategories?.length) &&
        isDesktop && (
          <Box
            align="center"
            direction="row"
            className={styles.breadCrumbsWrapper}
            data-role="breadcrumbs-wrapper"
          >
            {!!selectedProviders?.length && (
              <BreadCrumbsList
                onApplyClick={onApplyClickProviders}
                title={t('web.games.search.filters.providers')}
                selectedItemsList={selectedProvidersWithNames}
                onFilterItemClick={onFilterItemClick}
                filter={providersFilter}
              />
            )}
            {!!selectedCategories?.length && (
              <BreadCrumbsList
                onApplyClick={onApplyClickCategories}
                title={t('web.games.search.filters.categories')}
                selectedItemsList={selectedCategoriesWithNames}
                onFilterItemClick={onFilterItemClick}
                filter={categoriesFilter}
              />
            )}
            {isFilterFilled && (
              <Button
                date-role="c-search-modal-breadCrumb-reset"
                intent="primary"
                actionType="color2"
                size="s"
                onClick={resetAllFilters}
                className={styles.resetAllButton}
              >
                <AText
                  size="xs"
                  date-role="c-search-modal-breadCrumb-reset-text"
                >
                  {t('web.games.search.filters.reset.all')}
                </AText>
              </Button>
            )}
          </Box>
        )}
    </Box>
  );
};

SearchInfo.propTypes = {
  gamesAmount: PropTypes.number,
  selectedProviders: PropTypes.arrayOf(PropTypes.string),
  selectedCategories: PropTypes.arrayOf(PropTypes.string),
  onFilterItemClick: PropTypes.func,
  onApplyClickProviders: PropTypes.func,
  onApplyClickCategories: PropTypes.func,
  resetAllFilters: PropTypes.func.isRequired,
  providersFilter: PropTypes.array,
  categoriesFilter: PropTypes.array,
  feedName: PropTypes.string
};

export default SearchInfo;
