import { useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { NativeSlider, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { MobileItemSlide } from './MobileItemSlide';

import styles from './index.module.css';

type CategoriesSliderProps = {
  onChange: (id: string) => void;
  items: Array<{
    id: string;
    isActive: boolean;
    label: string;
    logo?: string;
    logoActive?: string;
  }>;
  defaultItemLogo?: string;
  className?: string;
  isCollections?: boolean;
  'data-role'?: string;
};

export const CategoriesSlider = ({
  onChange,
  items,
  defaultItemLogo,
  className,
  isCollections,
  'data-role': dataRole
}: CategoriesSliderProps) => {
  const { isDesktop } = useDeviceStore();

  const handleCarouselSlideSelect = useCallback(
    ({ index }: { index: number }) => {
      onChange(items[index].id);
    },
    [items, onChange]
  );

  const categoriesSlides = useMemo(
    () =>
      items.map(
        (
          { id, isActive, label, logo = defaultItemLogo, logoActive },
          index
        ) => {
          const actualLogo = logo || defaultItemLogo;

          return (
            <MobileItemSlide
              logo={actualLogo}
              logoActive={logoActive}
              isActive={isActive && !isCollections}
              label={label}
              key={id}
              onClick={() => handleCarouselSlideSelect({ index })}
            />
          );
        }
      ),
    [defaultItemLogo, items]
  );

  return isDesktop ? (
    <SwiperCarousel
      className={styles.carouselWrapper}
      autoPlay={false}
      animationDuration={200}
      navigation={{ arrows: false }}
      slidesPerView="auto"
      spaceBetween={4}
    >
      {categoriesSlides}
    </SwiperCarousel>
  ) : (
    <NativeSlider
      data-role={dataRole}
      className={clsx([className])}
      align="center"
      gap="xs"
    >
      {categoriesSlides}
    </NativeSlider>
  );
};
