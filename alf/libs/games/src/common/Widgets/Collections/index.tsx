import { useMemo, useRef } from 'react';
import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import {
  useIsHorizontalScrollDisabled,
  usePrepareCollectionsCategories,
  useSectionDesktopHorizontalScroll
} from '../../../hooks';
import type { CasinoTypeUnion } from '../../../types';
import GamesSectionHeader from '../../GamesSectionHeader';
import { HorizontallyScrollableContainerWrapper } from '../../HorizontallyScrollableContainerWrapper';
import { SingleCollectionCard } from './SingleCollectionCard';

import styles from './index.module.css';

export const CollectionsWidget = ({
  config,
  isDesktopHorizontalScroll = false
}: {
  config: { casinoType: CasinoTypeUnion };
  isDesktopHorizontalScroll?: boolean;
}) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { isDarkModeEnabled } = useColorScheme();
  const jackpotsWidgetWrapperRef = useRef(null);

  const isContainerScrollableHorizontally =
    isDesktopHorizontalScroll || !isDesktop;

  const { casinoType } = config;
  const mergeCategories = usePrepareCollectionsCategories(casinoType, 3);
  const isCollectionsDisplayed = Boolean(mergeCategories.length);

  const {
    sectionRef: collectionsScrollableContainerRef,
    ...sliderButtonsProps
  } = useSectionDesktopHorizontalScroll({
    scrollAmountPx: 287,
    isLogicOn: isDesktopHorizontalScroll && isCollectionsDisplayed
  });

  const collectionsSlides = useMemo(
    () =>
      mergeCategories.map((category) => (
        <Box
          key={category.id}
          className={styles.slideWrapper}
          data-role="widget-collections-slide-wrapper"
        >
          <SingleCollectionCard category={category} casinoType={casinoType} />
        </Box>
      )),
    [mergeCategories, casinoType]
  );

  const { isHorizontalScrollDisabled } = useIsHorizontalScrollDisabled({
    isScrollableContainer:
      isContainerScrollableHorizontally && isCollectionsDisplayed,
    preparedList: collectionsSlides,
    wrapperRef: jackpotsWidgetWrapperRef,
    containerRef: collectionsScrollableContainerRef
  });

  if (!isCollectionsDisplayed) {
    return null;
  }

  return (
    <Box direction="column" data-role="widget-collections">
      <GamesSectionHeader
        title={t('web.games.widget.collections')}
        withSliderArrow={
          !isHorizontalScrollDisabled && isDesktopHorizontalScroll
        }
        {...sliderButtonsProps}
      />

      {isContainerScrollableHorizontally ? (
        <Box
          data-role="widget-collections-wrapper"
          ref={jackpotsWidgetWrapperRef}
        >
          <HorizontallyScrollableContainerWrapper
            className={styles.collectionsCarouselMobile}
            dataRolePrefix="widget-collections"
            ref={collectionsScrollableContainerRef}
          >
            {collectionsSlides}
          </HorizontallyScrollableContainerWrapper>
        </Box>
      ) : (
        <SwiperCarousel
          className={styles.collectionsCarousel}
          navigation={{
            arrows: true
          }}
          arrow={{
            name: 'icons/general/nav/back',
            leftClass: clsx([
              styles.sliderArrow,
              isDarkModeEnabled && styles.sliderArrowDark
            ]),
            rightClass: clsx([
              styles.sliderArrow,
              styles.sliderArrowRight,
              isDarkModeEnabled && styles.sliderArrowDark
            ]),
            size: 'm',
            isHideAtEdge: true,
            moveCount: 1
          }}
          autoPlay={false}
          animationDuration={200}
          slidesPerView="auto"
          spaceBetween={8}
        >
          {collectionsSlides}
        </SwiperCarousel>
      )}
    </Box>
  );
};
