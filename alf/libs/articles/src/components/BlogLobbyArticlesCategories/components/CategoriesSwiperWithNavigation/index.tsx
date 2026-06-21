import 'swiper/css';

import { Children, useEffect, useState } from 'react';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import { Box, Button } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type SwiperType = SwiperClass & {
  slidesGrid?: number[];
  slidesSizesGrid?: number[];
};

export const CategoriesSwiperWithNavigation = ({
  children,
  selectedCategoryIndex
}: {
  children: React.ReactNode;
  selectedCategoryIndex: number;
}) => {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);
  const [visibleSlidesCount, setVisibleSlidesCount] = useState(0);
  const [isEnd, setIsEnd] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const onReach = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  const calculateVisibleSlides = (swiper: SwiperType) => {
    if (swiper) {
      const containerWidth = swiper.width;
      let totalWidth = 0;
      let count = 0;
      for (let i = swiper.activeIndex; i < swiper.slides.length; i++) {
        const slide = swiper.slides[i];
        const slideFullWidth = slide.clientWidth + 16;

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

      setVisibleSlidesCount(count);
      onReach(swiper);
    }
  };

  const onSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.activeIndex);
    calculateVisibleSlides(swiper);
  };

  const onInit = (swiper: SwiperType) => {
    setSwiperRef(swiper);
    setActiveIndex(swiper.activeIndex);
    calculateVisibleSlides(swiper);
  };

  const slideTo = (index: number) => {
    if (swiperRef) {
      swiperRef.slideTo(index, 500);
      onReach(swiperRef);
    }
  };

  const slideNext = () => {
    if (swiperRef) {
      slideTo(swiperRef.activeIndex + visibleSlidesCount);
    }
  };

  const slidePrev = () => {
    if (swiperRef) {
      slideTo(swiperRef.activeIndex - visibleSlidesCount);
    }
  };

  const childrenCount = Children.count(children);

  useEffect(() => {
    if (swiperRef) {
      calculateVisibleSlides(swiperRef);
      onReach(swiperRef);
    }
  }, [childrenCount]);

  useEffect(() => {
    if (
      swiperRef &&
      selectedCategoryIndex > 0 &&
      (!swiperRef.slidesGrid ||
        !swiperRef.slidesSizesGrid ||
        swiperRef.slidesGrid[selectedCategoryIndex] < -swiperRef.translate ||
        swiperRef.slidesGrid[selectedCategoryIndex] +
          swiperRef.slidesSizesGrid[selectedCategoryIndex] +
          selectedCategoryIndex * 16 >
          -swiperRef.translate + swiperRef.width)
    ) {
      swiperRef.slideTo(selectedCategoryIndex);
    }
  }, [swiperRef, selectedCategoryIndex]);

  return (
    <Box className={styles.categoriesWithNavButtons}>
      <Swiper
        onSlideChange={onSlideChange}
        onInit={onInit}
        onSwiper={setSwiperRef}
        slidesPerView="auto"
        allowTouchMove={false}
        simulateTouch={false}
        onReachEnd={onReach}
        onReachBeginning={onReach}
        spaceBetween={16}
        className={styles.categoriesSwiper}
      >
        {Children.map(children, (child, index) => (
          <SwiperSlide
            key={`swiper-slide-${index + 1}`}
            className={styles.swiperSlide}
          >
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
      {childrenCount > visibleSlidesCount && (
        <Box className={styles.categoriesNavButtons}>
          <Button
            size="xs"
            actionType="color2"
            iconOnly={true}
            iconRight={<Icon name="icons/general/nav/left" />}
            onClick={slidePrev}
            disabled={isBeginning}
          />
          <Button
            size="xs"
            actionType="color2"
            iconOnly={true}
            iconRight={<Icon name="icons/general/nav/right" />}
            onClick={slideNext}
            disabled={
              isEnd || activeIndex + visibleSlidesCount >= childrenCount
            }
          />
        </Box>
      )}
    </Box>
  );
};
