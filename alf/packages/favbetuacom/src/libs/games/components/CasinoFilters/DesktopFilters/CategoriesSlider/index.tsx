import { FC, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { DesktopItemSlide } from './DesktopItemSlide';
import { ICategoriesSliderProps } from './types';

import styles from './index.module.css';

export const CategoriesSlider: FC<ICategoriesSliderProps> = ({
  onChange,
  items,
  defaultItemLogo,
  defaultItemLogoActive,
  className,
  'data-role': dataRole
}) => {
  const handleCarouselSlideSelect = useCallback(
    ({ index }: { index: number }) => {
      onChange(items[index].id);
    },
    [items, onChange]
  );

  const categoriesSlides = useMemo(() => {
    return items.map((item, index) => (
      <DesktopItemSlide
        key={item.id}
        id={item.id}
        logo={item.logo || defaultItemLogo}
        logoActive={item.logoActive || defaultItemLogoActive}
        isActive={item.isActive}
        label={item.label}
        onClick={() => handleCarouselSlideSelect({ index })}
      />
    ));
  }, [
    defaultItemLogo,
    defaultItemLogoActive,
    handleCarouselSlideSelect,
    items
  ]);

  return (
    <Box
      data-role={dataRole}
      className={clsx(styles.wrapper, className)}
      align="center"
    >
      <SwiperCarousel
        className={styles.carouselWrapper}
        navigation={{ arrows: true }}
        autoPlay={false}
        animationDuration={200}
        classNames={{
          container: styles.carouselContainer
        }}
        arrow={{
          name: 'icons/general/nav/next',
          leftClass: clsx(styles.sliderArrow, styles.sliderArrowLeft),
          rightClass: clsx(styles.sliderArrow, styles.sliderArrowRight),
          size: 'm',
          isHideAtEdge: true,
          moveCount: 3
        }}
        slidesPerView="auto"
      >
        {categoriesSlides}
      </SwiperCarousel>
    </Box>
  );
};
