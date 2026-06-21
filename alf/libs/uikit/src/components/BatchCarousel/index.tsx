import 'swiper/css';

import { Children, FC, useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';
import { isEmpty } from 'lodash-es';
import { Swiper as SwiperType } from 'swiper';
import { FreeMode, Mousewheel } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';
import { Button } from '../Button';
import { Dots } from '../Dots';
import { DOTS_TYPE, POSITION_TYPES } from '../Dots/constants';
import { BatchCarouselProps } from './types';

import styles from './index.module.css';

const calculateVisibleCount = (swiper: SwiperType, space: number) => {
  const containerWidth = swiper.width;

  let totalWidth = 0;
  let count = 0;

  for (let i = swiper.activeIndex; i < swiper.slides.length; i++) {
    const slide = swiper.slides[i];
    const slideFullWidth = slide.clientWidth + space;

    if (totalWidth + slideFullWidth <= containerWidth) {
      totalWidth += slideFullWidth;
      count++;
    } else if (totalWidth + slide.clientWidth <= containerWidth) {
      totalWidth += slide.clientWidth;
      count++;
    } else {
      break;
    }
  }

  return count;
};

export const BatchCarousel: FC<BatchCarouselProps> = ({
  title,
  language,
  children,
  link = '',
  breakpoints,
  slidesPerView,
  LocalizedLink,
  allButton = {},
  classNames = {},
  showDots = false,
  spaceBetween = 0,
  resetToFirstSlide,
  ShadowElementLeft,
  ShadowElementRight,
  showArrowsIfNoScroll = true,
  ...swiperProps
}) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [isEnd, setIsEnd] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [actualSlidesPerView, setActualSlidesPerView] = useState(slidesPerView);
  const [activeIndex, setActiveIndex] = useState(0);

  const {
    sliderContainer,
    sliderClassName,
    titleWrapper,
    slideClassName,
    titleClassName,
    arrowsWrapper,
    allButtonClassName
  } = classNames;

  const onSlideTo = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current.slideTo(index, 500);
      onReach(swiperRef.current);
    }
  };

  const onReach = (swiper: SwiperType) => {
    setIsEnd(swiper.isEnd);
    setIsBeginning(swiper.isBeginning);
    setActualSlidesPerView(swiper.params.slidesPerView);
  };

  const calculateVisibleSlides = (swiper: SwiperType) => {
    if (swiper) {
      const count = calculateVisibleCount(swiper, spaceBetween);

      onReach(swiper);
      setVisibleCount(count);
    }
  };

  const onSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.activeIndex);
    calculateVisibleSlides(swiper);
  };

  const onInit = (swiper: SwiperType) => {
    swiperRef.current = swiper;

    setActiveIndex(swiper.activeIndex);
    calculateVisibleSlides(swiper);
  };

  const onSlide = (dir: 'next' | 'prev') => () => {
    if (swiperRef.current) {
      const offset = dir === 'next' ? visibleCount : -visibleCount;

      onSlideTo(swiperRef.current.activeIndex + offset);
    }
  };

  const onSwiper = (swiper: SwiperType) => {
    swiperRef.current = swiper;
  };

  const onSetActiveIndex = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current?.slideToLoop(index);

      onReach(swiperRef.current);
    }
  };

  const childrenCount = Children.count(children);

  const slidesToShow = activeIndex + visibleCount;

  const shouldShowArrows =
    slidesToShow < childrenCount ||
    (activeIndex > 0 && slidesToShow <= childrenCount) ||
    showArrowsIfNoScroll;

  useEffect(() => {
    if (resetToFirstSlide && swiperRef.current) {
      onSlideTo(0);
    }
  }, [resetToFirstSlide]);

  useEffect(() => {
    if (swiperRef.current) {
      onReach(swiperRef.current);
    }
  }, [childrenCount]);

  return (
    <Box
      direction="column"
      key={language ? `batch-carousel-${language}` : 'batch-carousel'}
      className={clsx(styles.sliderContainer, sliderContainer)}
      data-testid="batch-carousel"
    >
      <Box justify="between" align="center" bottom="m" className={titleWrapper}>
        {title && (
          <AText
            className={titleClassName}
            data-testid="carousel-title"
            {...(link && { component: LocalizedLink, to: link })}
          >
            {title}
          </AText>
        )}
        <Box gap="s">
          {!isEmpty(allButton) && (
            <Button
              size="xs"
              actionType="color2"
              className={allButtonClassName || styles.allButton}
              data-testid="carousel-all-button"
              {...(allButton.onClick
                ? { onClick: allButton.onClick }
                : { component: LocalizedLink, to: link })}
            >
              {allButton.title}
            </Button>
          )}
          {shouldShowArrows && (
            <Box
              gap="s"
              className={arrowsWrapper}
              data-testid="carousel-arrows"
            >
              <Button
                size="xs"
                className={styles.arrowButton}
                iconOnly={true}
                actionType="color2"
                iconRight={<Icon name="icons/general/nav/left" />}
                onClick={onSlide('prev')}
                disabled={isBeginning}
                data-testid="carousel-prev-button"
              />
              <Button
                size="xs"
                className={styles.arrowButton}
                iconOnly={true}
                actionType="color2"
                iconRight={<Icon name="icons/general/nav/right" />}
                onClick={onSlide('next')}
                disabled={isEnd}
                data-testid="carousel-next-button"
              />
            </Box>
          )}
        </Box>
      </Box>
      <Box>
        {ShadowElementLeft && (
          <ShadowElementLeft isDisabledElement={isBeginning} isLeft={true} />
        )}
        <Swiper
          onSlideChange={onSlideChange}
          onInit={onInit}
          modules={[FreeMode, Mousewheel]}
          onSwiper={onSwiper}
          className={clsx(styles.swiper, sliderClassName)}
          slidesPerView={slidesPerView}
          breakpoints={breakpoints}
          spaceBetween={spaceBetween}
          freeMode={{ enabled: true, sticky: true }}
          mousewheel={{ enabled: true, forceToAxis: true }}
          onReachEnd={onReach}
          onReachBeginning={onReach}
          onBreakpoint={onReach}
          data-testid="carousel-swiper"
          {...swiperProps}
        >
          {Children.map(children, (child, index) => (
            <SwiperSlide
              className={slideClassName}
              key={`swiper-slide-${index + 1}`}
              data-testid={`carousel-slide-${index}`}
            >
              {child}
            </SwiperSlide>
          ))}
        </Swiper>
        {showDots && actualSlidesPerView === 1 && (
          <Dots
            dotsNumber={childrenCount}
            activeIndex={activeIndex}
            setActiveIndex={onSetActiveIndex}
            className={styles.dotsWrapper}
            data-testid="carousel-dots"
            config={{ type: DOTS_TYPE.SMALL, position: POSITION_TYPES.INSIDE }}
          />
        )}
        {ShadowElementRight && <ShadowElementRight isDisabledElement={isEnd} />}
      </Box>
    </Box>
  );
};
