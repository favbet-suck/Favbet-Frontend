import { FC, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { Box, NativeSlider, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { DesktopItemSlide } from './DesktopItemSlide';
import { MobileItemSlide } from './MobileItemSlide';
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
  const { isDesktop, isMobile }: { isDesktop?: boolean; isMobile?: boolean } =
    useDeviceStore();

  const SlideComponent = isDesktop ? DesktopItemSlide : MobileItemSlide;

  const handleCarouselSlideSelect = useCallback(
    ({ index }: { index: number }) => {
      onChange(items[index].id);
    },
    [items, onChange]
  );

  const categoriesSlides = useMemo(() => {
    return items.map((item, index) => (
      <SlideComponent
        key={item.id}
        id={item.id}
        gap={isMobile ? 4 : 0}
        logo={item.logo || defaultItemLogo}
        logoActive={item.logoActive || defaultItemLogoActive}
        isActive={item.isActive}
        label={item.label}
        onClick={() => handleCarouselSlideSelect({ index })}
      />
    ));
  }, [
    SlideComponent,
    defaultItemLogo,
    defaultItemLogoActive,
    handleCarouselSlideSelect,
    isDesktop,
    items
  ]);

  return (
    <Box
      data-role={dataRole}
      className={clsx(styles.wrapper, className)}
      align="center"
    >
      {isDesktop ? (
        <SwiperCarousel
          className={styles.carouselWrapper}
          navigation={{ arrows: isDesktop }}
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
      ) : (
        <NativeSlider data-role={dataRole} align="center">
          {categoriesSlides}
        </NativeSlider>
      )}
    </Box>
  );
};
