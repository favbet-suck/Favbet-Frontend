import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useGetFeedName, useIsFeedDataLoaded } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { FilterSkeleton } from '../../../../libs/games/components/Casino/components/FilterSkeleton';
import { Filters } from '../../../../libs/games/components/Filters';
import SliderItem from '../../../../libs/games/components/Filters/components/SliderItem';

import styles from './index.module.css';

export const BannerFilters = ({ isStickyType = false }) => {
  const { t } = useI18n();
  const { generalLobbyBannerFiltersConfig: config = {} } = useOtherSettings();
  const { categories } = config;
  const feedName = useGetFeedName(config.casinoType);
  const isLoaded = useIsFeedDataLoaded(feedName);

  const categoriesSlides = useMemo(
    () =>
      categories?.map(({ id, label, ...rest }) => (
        <SliderItem key={id} id={id} {...rest} label={t(label)} />
      )),
    [categories, t]
  );

  if (isEmpty(config)) {
    return null;
  }

  return (
    <Box direction="column" className={styles.wrapper}>
      {!isLoaded ? (
        <FilterSkeleton key="filter-skelet" />
      ) : (
        <Filters
          config={config}
          casinoType={config.casinoType}
          customCategories={categoriesSlides}
          isStickyType={isStickyType}
        />
      )}
    </Box>
  );
};
