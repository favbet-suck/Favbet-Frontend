import 'swiper/css';

import React, {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Swiper as SwiperType } from 'swiper';
import { Autoplay, FreeMode, Mousewheel } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { SwiperOptions } from 'swiper/types';
import { IS_PRERENDER, useDebounce } from '@namespace/helpers';
import { Icon, IconSize } from '@namespace/icons2';
import { Box } from '../Box';
import { Dots } from '../Dots';

import styles from './index.module.css';

interface ArrowConfig {
  name: string;
  leftClass: string;
  rightClass: string;
  background?: string;
  size?: IconSize;
  isHideAtEdge?: boolean;
  moveCount?: number;
}

interface NavigationConfig {
  arrows?: boolean;
  dots?: Record<string, unknown>;
}

interface CarouselProps {
  children?: React.ReactNode;
  headerComponent?: React.ReactElement<{
    onClickArrowRight: unknown;
    onClickArrowLeft: unknown;
    arrowActiveStatus: {
      isRightArrowHidden: unknown;
      isLeftArrowHidden: unknown;
    };
    areDotsShown?: boolean;
  }>;
  rotationInterval?: number;
  pauseRotationOnFocus?: boolean;
  navigation?: NavigationConfig;
  animationDuration?: number;
  circular?: boolean;
  autoPlay?: boolean;
  autoHeight?: boolean;
  arrow?: ArrowConfig;
  setIsMove?: (isMove: boolean) => void;
  classNames?: {
    container?: string;
    slideWrapper?: string;
  };
  selectedPanelIndex?: number;
  dotsWrapper?: string;
  slidesPerView?: number | 'auto';
  spaceBetween?: number;
  style?: React.CSSProperties | undefined;
  breakpoints?: Record<number | string, SwiperOptions>;
  className?: string;
  slideZIndexDecrease?: number;
  allowTouchMove?: boolean;
  setVisiblePanels?: (count: number) => void;
  'data-role'?: string;
  carouselName?: string;
}

const calculateVisibleSlidesCount = (swiper: SwiperType): number => {
  const { params, slides, translate, width } = swiper;

  if (typeof params.slidesPerView === 'number' && params.slidesPerView) {
    return Math.ceil(params.slidesPerView);
  }

  const slidesCount = slides.filter((slide) => {
    const slideLeft = slide.offsetLeft;
    const slideRight = slideLeft + slide.offsetWidth;
    const slideWidth = slide.offsetWidth;

    const swiperLeft = translate * -1;
    const swiperRight = swiperLeft + width;

    const visibleLeft = Math.max(slideLeft, swiperLeft);
    const visibleRight = Math.min(slideRight, swiperRight);
    const visibleWidth = visibleRight - visibleLeft;

    return visibleWidth >= slideWidth;
  }).length;

  if (params.loop) {
    return slidesCount + 1;
  }

  return slidesCount;
};

export const SwiperCarousel: React.FC<CarouselProps> = ({
  children,
  headerComponent,
  rotationInterval = 5,
  pauseRotationOnFocus = false,
  navigation = {},
  arrow = {
    name: 'icons/general/nav/back',
    leftClass: `${styles.controllerItem} ${styles.controllerArrow} ${styles.arrowPrevious}`,
    rightClass: `${styles.controllerItem} ${styles.controllerArrow} ${styles.arrowNext}`,
    background: `${styles.background}`,
    size: 'l',
    isHideAtEdge: false
  },
  setIsMove = () => {},
  classNames = {},
  selectedPanelIndex,
  dotsWrapper = '',
  slidesPerView = 1,
  spaceBetween = 0,
  animationDuration = 750,
  circular = false,
  autoPlay = true,
  autoHeight = false,
  style,
  breakpoints,
  slideZIndexDecrease,
  allowTouchMove = true,
  setVisiblePanels,
  className,
  'data-role': dataRole = '',
  carouselName,
  ...props
}) => {
  const { arrows = true, dots = {} } = navigation;
  const swiperRef = React.useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isEnd, setIsEnd] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [visibleSlides, setVisibleSlides] = useState(0);

  const animationStart = useCallback(() => {
    setIsMove(true);
  }, [setIsMove]);

  const animationStop = useCallback(() => {
    setIsMove(false);
  }, [setIsMove]);

  const childrenCount = Children.count(children);

  const showControls = useDebounce(childrenCount > visibleSlides, 500);

  const showOneSlide = useMemo(() => {
    const hasOnlyOneChild = childrenCount === 1;
    const isSingleView = slidesPerView === 1 || slidesPerView === 'auto';

    const allBreakpoints = Object.values(breakpoints || {});
    const allSingleViewBreakpoints = allBreakpoints.every(
      (breakpoint) =>
        !breakpoint?.slidesPerView || breakpoint.slidesPerView === 1
    );

    return isSingleView && hasOnlyOneChild && allSingleViewBreakpoints;
  }, [childrenCount, slidesPerView, breakpoints]);

  const isLooped = useMemo(
    () => (circular && childrenCount <= visibleSlides ? false : circular),
    [circular, childrenCount, visibleSlides]
  );

  const onReach = (swiper: SwiperType | null) => {
    if (swiper) {
      const updateVisibleSlides = () => {
        const visibleCount = calculateVisibleSlidesCount(swiper);

        if (circular) {
          setVisibleSlides(visibleCount);
        }

        if (setVisiblePanels) {
          setVisiblePanels(visibleCount);
        }
      };

      updateVisibleSlides();

      swiper.on('slideChange', updateVisibleSlides);
      swiper.on('resize', updateVisibleSlides);

      setTimeout(() => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
      }, 100); // Timeout is required because isBeginning and isEnd are updated with a delay
    }
  };

  const onSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
    onReach(swiper);
  };

  const handleAutoplay = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
    onReach(swiper);
  };

  const onClickArrowRight = () => {
    if (swiperRef) {
      if (arrow.moveCount) {
        swiperRef.current?.slideToLoop(activeIndex + arrow.moveCount);
      } else {
        swiperRef.current?.slideNext();
      }
      onReach(swiperRef.current);
    }
  };

  const onClickArrowLeft = () => {
    if (swiperRef) {
      if (arrow.moveCount) {
        swiperRef.current?.slideToLoop(activeIndex - arrow.moveCount);
      } else {
        swiperRef.current?.slidePrev();
      }

      onReach(swiperRef.current);
    }
  };

  useEffect(() => {
    if (swiperRef) {
      onReach(swiperRef.current);
    }
  }, [childrenCount]);

  const slidesPerViewAuto = slidesPerView === 'auto';

  const { container = '', slideWrapper = '' } = classNames;

  const areDotsShown = showControls && dots && !isEmpty(dots);

  return (
    <Box
      className={clsx([styles.sliderContainer, container])}
      data-role={
        dataRole || `slider-container${carouselName ? `-${carouselName}` : ''}`
      }
    >
      {headerComponent &&
        React.cloneElement(headerComponent, {
          onClickArrowRight,
          onClickArrowLeft,
          arrowActiveStatus: {
            isRightArrowHidden: isEnd,
            isLeftArrowHidden: isBeginning
          },
          areDotsShown
        })}
      {!showOneSlide &&
        showControls &&
        ((arrows && !arrow.isHideAtEdge) ||
          (arrows && arrow.isHideAtEdge && !isBeginning)) && (
          <Box
            onClick={onClickArrowLeft}
            className={arrow.leftClass}
            data-role="slider-arrow-container_left"
          >
            <Box
              className={arrow.background}
              data-role="slider-arrow-background"
            />
            <Icon
              className={styles.icon}
              name={arrow.name}
              size={arrow.size}
              data-role="slider-arrow-icon_left"
            />
          </Box>
        )}
      {!showOneSlide && (
        <Swiper
          dir="ltr"
          style={style}
          modules={[
            ...(autoPlay && !IS_PRERENDER ? [Autoplay] : []),
            ...(allowTouchMove ? [Mousewheel, FreeMode] : [])
          ]}
          autoHeight={autoHeight}
          autoplay={
            rotationInterval
              ? {
                  delay: rotationInterval * 1000,
                  pauseOnMouseEnter: pauseRotationOnFocus
                }
              : false
          }
          loop={isLooped}
          speed={animationDuration}
          initialSlide={selectedPanelIndex ?? 0}
          className={clsx([styles.slider, className])}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={onSlideChange}
          onAutoplay={handleAutoplay}
          onTransitionStart={animationStart}
          onTransitionEnd={animationStop}
          onTouchStart={animationStart}
          onTouchEnd={animationStop}
          slidesPerView={slidesPerView}
          spaceBetween={spaceBetween}
          breakpoints={breakpoints}
          allowTouchMove={allowTouchMove}
          touchRatio={0.5} // Decreasing swipe sensitivity
          data-role="swiper-slides-wrapper"
          {...(allowTouchMove && {
            freeMode: { enabled: true, sticky: true },
            mousewheel: { enabled: true, forceToAxis: true, sensitivity: 0.5 }
          })}
          {...props}
        >
          {React.Children.map(children, (child, index) => (
            <SwiperSlide
              {...(slideZIndexDecrease
                ? { style: { zIndex: slideZIndexDecrease - index } } // Need for UA13 TopGames
                : {})}
              key={`swiper-slide-${index + 1}`}
              className={clsx([
                styles.slide,
                slideWrapper,
                {
                  [styles.slidesPerViewAuto]: slidesPerViewAuto && !slideWrapper
                }
              ])}
              data-role={`${activeIndex === index ? 'active_' : ''}swiper-slide`}
            >
              {child}
            </SwiperSlide>
          ))}
        </Swiper>
      )}
      {showOneSlide && (
        <Box className={clsx([styles.slider, className])} style={style}>
          {React.Children.toArray(children)[0]}
        </Box>
      )}
      {areDotsShown && (
        <Dots
          dotsNumber={childrenCount}
          activeIndex={activeIndex}
          setActiveIndex={(index) => {
            swiperRef.current?.slideToLoop(index);
            onReach(swiperRef.current);
          }}
          className={dotsWrapper}
          config={dots}
        />
      )}
      {!showOneSlide &&
        showControls &&
        ((arrows && !arrow.isHideAtEdge) ||
          (arrows && arrow.isHideAtEdge && !isEnd)) && (
          <Box
            onClick={onClickArrowRight}
            className={arrow.rightClass}
            data-role="slider-arrow-container_right"
          >
            <Box
              className={arrow.background}
              data-role="slider-arrow-background"
            />
            <Icon
              className={styles.icon}
              name={arrow.name}
              size={arrow.size}
              data-role="slider-arrow-icon_right"
            />
          </Box>
        )}
    </Box>
  );
};
