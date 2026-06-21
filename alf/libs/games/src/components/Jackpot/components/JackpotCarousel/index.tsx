import { forwardRef, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { HorizontallyScrollableContainerWrapper } from '../../../../common/HorizontallyScrollableContainerWrapper';
import {
  useGetCasinoLobbyConfigs,
  useIsHorizontalScrollDisabled
} from '../../../../hooks';
import type { CasinoTypeUnion, IGamesCategoryWidget } from '../../../../types';
import { SingleJackpotCard } from './SingleJackpotCard';

import styles from './index.module.css';

export const JackpotCarousel = forwardRef<
  HTMLDivElement,
  {
    preparedJackpotsCategories: (IGamesCategoryWidget & {
      jackpotIdentifier: string;
      jackpotTotalData?: { currentWin?: string | number; currency?: string };
    })[];
    casinoType: CasinoTypeUnion;
    rotationSpeed?: number | string;
    setIsHorizontalScrollDisabled?: (v: boolean) => void;
  }
>(
  (
    {
      preparedJackpotsCategories,
      casinoType,
      rotationSpeed,
      setIsHorizontalScrollDisabled: setIsHorizontalScrollDisabledProp
    },
    jackpotsScrollableContainerRef
  ) => {
    const { isDesktopHorizontalScroll } = useGetCasinoLobbyConfigs();
    const { isDesktop } = useDeviceStore();

    const jackpotsWidgetWrapperRef = useRef<HTMLDivElement | null>(null);

    const isContainerScrollableHorizontally =
      isDesktopHorizontalScroll || !isDesktop;

    const rotationInterval = Number.isNaN(Number(rotationSpeed))
      ? 0
      : Number(rotationSpeed);

    const jackpotSlides = useMemo(
      () =>
        preparedJackpotsCategories.map((jackpotCategory) => (
          <SingleJackpotCard
            key={jackpotCategory.id}
            jackpotCategory={jackpotCategory}
            casinoType={casinoType}
          />
        )),
      [preparedJackpotsCategories, casinoType]
    );

    useIsHorizontalScrollDisabled({
      isScrollableContainer: Boolean(isContainerScrollableHorizontally),
      preparedList: jackpotSlides,
      wrapperRef: jackpotsWidgetWrapperRef,
      containerRef:
        jackpotsScrollableContainerRef as unknown as React.RefObject<HTMLDivElement>,
      setIsHorizontalScrollDisabled: setIsHorizontalScrollDisabledProp
    });

    return isContainerScrollableHorizontally ? (
      <Box
        data-role="jackpot-widget-carousel-wrapper"
        ref={jackpotsWidgetWrapperRef}
      >
        <HorizontallyScrollableContainerWrapper
          className={styles.collectionsCarouselMobile}
          dataRolePrefix="jackpot-widget"
          ref={
            isDesktopHorizontalScroll
              ? (jackpotsScrollableContainerRef as unknown as React.RefObject<HTMLDivElement>)
              : null
          }
        >
          {jackpotSlides}
        </HorizontallyScrollableContainerWrapper>
      </Box>
    ) : (
      <Box data-role="jackpot-widget-desktop-slider-wrapper">
        <SwiperCarousel
          className={styles.jackpotsCarousel}
          rotationInterval={rotationInterval}
          navigation={{
            arrows: isDesktop
          }}
          arrow={{
            name: 'icons/general/nav/back',
            leftClass: clsx([styles.sliderArrow]),
            rightClass: clsx([styles.sliderArrow, styles.sliderArrowRight]),
            size: 'm',
            isHideAtEdge: !rotationInterval
          }}
          circular={!!rotationInterval}
          autoPlay={!!rotationInterval}
          pauseRotationOnFocus={true}
          animationDuration={200}
          slidesPerView="auto"
          spaceBetween={8}
          carouselName="jackpots-widget"
        >
          {jackpotSlides}
        </SwiperCarousel>
      </Box>
    );
  }
);
