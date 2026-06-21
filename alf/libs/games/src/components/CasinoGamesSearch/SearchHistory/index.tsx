import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

export const SearchHistory = ({
  searchesList,
  onSearchItemClick,
  searchListTitle,
  selectedSearch
}: {
  searchesList: string[];
  onSearchItemClick: (searchQuery: string) => void;
  searchListTitle: string;
  selectedSearch: string;
}) => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();
  const { isDarkModeEnabled } = useColorScheme();

  const searchItemsSlides = useMemo(
    () =>
      searchesList.map((searchItem) => (
        <Box
          key={searchItem}
          className={clsx([
            styles.singleSearchItem,
            selectedSearch === searchItem && styles.selectedSearchItem
          ])}
          onClick={() => onSearchItemClick(searchItem)}
        >
          <AText
            color={
              selectedSearch === searchItem
                ? 'btn_secondary_color_4'
                : 'btn_secondary_color_3'
            }
            className={styles.searchItemText}
          >
            {searchItem}
          </AText>
        </Box>
      )),
    [searchesList, onSearchItemClick, selectedSearch]
  );

  return searchesList.length ? (
    <Box className={styles.searchHistorySection}>
      <AText
        breed="BU"
        size="l"
        color="txt_color_3"
        className={styles.searchHistorySectionTitle}
      >
        {t(searchListTitle)}
      </AText>
      <Box
        data-role="search-history-section"
        className={styles.searchHistoryContainer}
      >
        {isDesktop ? (
          <SwiperCarousel
            className={styles.searchHistoryCarousel}
            navigation={{
              arrows: true
            }}
            arrow={{
              name: 'icons/general/nav/back',
              leftClass: clsx([
                styles.sliderArrow,
                styles.sliderArrowLeft,
                isDarkModeEnabled && styles.sliderArrowDark
              ]),
              rightClass: clsx([
                styles.sliderArrow,
                styles.sliderArrowRight,
                isDarkModeEnabled && styles.sliderArrowDark
              ]),
              size: 's',
              isHideAtEdge: true,
              moveCount: 1
            }}
            autoPlay={false}
            animationDuration={200}
            slidesPerView="auto"
            spaceBetween={0}
          >
            {searchItemsSlides}
          </SwiperCarousel>
        ) : (
          <>{searchItemsSlides}</>
        )}
      </Box>
    </Box>
  ) : null;
};
