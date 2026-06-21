import { useEffect, useRef } from 'react';
import { NativeSlider } from '@alf/uikit';

type CategoriesNativeSliderProps = {
  selectedCategoryIndex: number;
  categoriesItems: React.ReactNode[];
};

export const CategoriesNativeSlider = ({
  selectedCategoryIndex,
  categoriesItems
}: CategoriesNativeSliderProps) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;

    if (slider) {
      const selectedChild = slider.children[selectedCategoryIndex + 1] as
        | HTMLElement
        | undefined;
      const selectedChildOffsetLeft = selectedChild
        ? selectedChild.offsetLeft
        : 0;
      const selectedChildWidth = selectedChild ? selectedChild.offsetWidth : 0;
      const sliderScrollLeft = slider.scrollLeft;
      const sliderWidth = slider.clientWidth;

      if (
        sliderScrollLeft + sliderWidth <
          selectedChildOffsetLeft + selectedChildWidth ||
        (sliderScrollLeft > selectedChildOffsetLeft &&
          sliderScrollLeft < selectedChildOffsetLeft + selectedChildWidth)
      ) {
        slider.scrollTo({
          left: selectedChildOffsetLeft - 16,
          behavior: 'smooth'
        });
      }
    }
  }, [selectedCategoryIndex]);

  return <NativeSlider sliderRef={sliderRef}>{categoriesItems}</NativeSlider>;
};
