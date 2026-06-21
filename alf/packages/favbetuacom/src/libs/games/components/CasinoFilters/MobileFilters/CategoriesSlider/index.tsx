import { useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { NativeSlider } from '@alf/uikit';
import { MobileItemSlide } from './MobileItemSlide';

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
    [defaultItemLogo, handleCarouselSlideSelect, isCollections, items]
  );

  return (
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
