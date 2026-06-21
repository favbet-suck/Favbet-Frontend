import { FC, useCallback, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import {
  useIsHorizontalScrollDisabled,
  useLoadCasinoFeed,
  useSectionDesktopHorizontalScroll
} from '../../../../hooks';
import { useCategories } from '../../../../store';
import { IGamesCategory } from '../../../../types';
import { HorizontallyScrollableContainerWrapper } from '../../../HorizontallyScrollableContainerWrapper';
import { IAnotherCasinoTypeListProps } from './types';

import styles from './index.module.css';

export const AnotherCasinoTypeList: FC<IAnotherCasinoTypeListProps> = ({
  feedName,
  gamesServiceUrl,
  headerComponent: HeaderComponent,
  itemComponent: ItemComponent,
  classNames = {},
  logoImg = null,
  analyticOpenCategory = null,
  analyticOpenViewAll = null,
  showArrows = false,
  slidesPerView,
  breakpoints,
  spaceBetween,
  limit,
  isDesktopHorizontalScroll = false
}) => {
  const anotherCasinoTypeWidgetWrapperRef = useRef(null);
  const {
    carouselOverride = '',
    widgetWrapperOverride,
    anotherCasinoTypeDesktopScrollableWidgetOverride,
    ...restClassNames
  } = classNames;
  const { isDesktop }: { isDesktop?: boolean } = useDeviceStore();

  const isContainerScrollableHorizontally =
    isDesktopHorizontalScroll || !isDesktop;

  const { push } = useHistory();
  const { t } = useI18n();
  useLoadCasinoFeed({
    feedNames: feedName,
    limit
  });
  const categories: IGamesCategory[] = useCategories(feedName);
  const isWidgetDisplayed = Boolean(categories.length);
  const { sectionRef: widgetScrollableContainerRef, ...sliderButtonsProps } =
    useSectionDesktopHorizontalScroll({
      scrollAmountPx: 378,
      isLogicOn: isDesktopHorizontalScroll && isWidgetDisplayed
    });

  const { casinoLive } = useGeneralRoutes();
  const { anotherCasinoTypeWidgetTextColor } = useOtherSettings();

  const onCardClick = useCallback(
    (categoryId: string, categoryName: string) => {
      if (analyticOpenCategory) {
        analyticOpenCategory(t(categoryName));
      }
      push(`${gamesServiceUrl}/${categoryId}`);
    },
    [analyticOpenCategory, gamesServiceUrl, push]
  );

  const onViewAllClick = () => {
    if (analyticOpenViewAll) {
      analyticOpenViewAll();
    }
  };

  const slides = useMemo(
    () =>
      categories.map((category) => (
        <ItemComponent
          key={category.id}
          category={category}
          colorList={anotherCasinoTypeWidgetTextColor}
          onClick={() => onCardClick(category.id, category.title)}
        />
      )),
    [categories, ItemComponent, anotherCasinoTypeWidgetTextColor, onCardClick]
  );

  const { isHorizontalScrollDisabled } = useIsHorizontalScrollDisabled({
    isScrollableContainer:
      isContainerScrollableHorizontally && isWidgetDisplayed,
    preparedList: slides,
    wrapperRef: anotherCasinoTypeWidgetWrapperRef,
    containerRef: widgetScrollableContainerRef
  });

  if (!isWidgetDisplayed) {
    return null;
  }

  return isContainerScrollableHorizontally ? (
    <Box direction="column" data-role="casino-widget">
      <HeaderComponent
        viewAll={casinoLive}
        onViewAllClick={onViewAllClick}
        title={t('web.games.widget.livegames')}
        {...(logoImg ? { logo: logoImg } : {})}
        withSliderArrow={
          !isHorizontalScrollDisabled && isDesktopHorizontalScroll
        }
        {...sliderButtonsProps}
      />
      <Box
        data-role="widget-another-casino-type-wrapper"
        ref={anotherCasinoTypeWidgetWrapperRef}
        className={widgetWrapperOverride}
      >
        <HorizontallyScrollableContainerWrapper
          dataRolePrefix="widget-another-casino-type"
          className={clsx(
            styles.anotherCasinoTypeDesktopScrollableWidget,
            anotherCasinoTypeDesktopScrollableWidgetOverride
          )}
          ref={widgetScrollableContainerRef}
        >
          {slides}
        </HorizontallyScrollableContainerWrapper>
      </Box>
    </Box>
  ) : (
    <Box direction="column" align="center" data-role="casino-widget">
      <SwiperCarousel
        className={clsx(styles.carousel, carouselOverride)}
        classNames={restClassNames}
        headerComponent={
          <HeaderComponent
            viewAll={casinoLive}
            onViewAllClick={onViewAllClick}
            title={t('web.games.widget.livegames')}
            {...(logoImg ? { logo: logoImg } : {})}
          />
        }
        navigation={{ arrows: isDesktop && showArrows }}
        arrow={{
          name: 'icons/general/nav/back',
          leftClass: clsx([styles.sliderArrow, styles.sliderArrowLeft]),
          rightClass: clsx([styles.sliderArrow, styles.sliderArrowRight]),
          size: 'm',
          isHideAtEdge: true,
          moveCount: 2
        }}
        autoPlay={false}
        animationDuration={200}
        slidesPerView={slidesPerView}
        breakpoints={breakpoints}
        spaceBetween={spaceBetween}
      >
        {slides}
      </SwiperCarousel>
    </Box>
  );
};
