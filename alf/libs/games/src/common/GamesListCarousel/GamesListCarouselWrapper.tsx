import React from 'react';
import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { HorizontallyScrollableContainerWrapper } from '../HorizontallyScrollableContainerWrapper';
import { IGamesListCarouselWrapperProps } from './types';

import styles from './index.module.css';

export const GamesListCarouselWrapper: React.FC<
  IGamesListCarouselWrapperProps
> = ({
  classNames = {},
  className,
  isFetching,
  children,
  dataRolePrefix,
  breakpoints,
  slidesPerView = 'auto'
}) => {
  const { isDesktop }: { isDesktop: boolean } = useDeviceStore();

  if (isDesktop) {
    return (
      <Box align="center" className={clsx([className])}>
        <SwiperCarousel
          className={clsx([
            styles.gameListCarousel,
            classNames.gameListCarouselSlider
          ])}
          navigation={{ arrows: isDesktop && !isFetching }}
          autoPlay={false}
          animationDuration={300}
          arrow={{
            name: 'icons/general/nav/back',
            leftClass: clsx([styles.sliderArrow, styles.sliderArrowLeft]),
            rightClass: clsx([styles.sliderArrow, styles.sliderArrowRight]),
            size: 'm',
            isHideAtEdge: true,
            moveCount: 2
          }}
          slidesPerView={slidesPerView}
          breakpoints={breakpoints}
          spaceBetween={8}
        >
          {children}
        </SwiperCarousel>
      </Box>
    );
  }

  return (
    <HorizontallyScrollableContainerWrapper dataRolePrefix={dataRolePrefix}>
      {children}
    </HorizontallyScrollableContainerWrapper>
  );
};
