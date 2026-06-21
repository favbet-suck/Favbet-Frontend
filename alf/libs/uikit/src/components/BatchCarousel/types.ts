import { ComponentType, ReactNode } from 'react';
import { SwiperOptions } from 'swiper/types';

export type ShadowElementProps = {
  isDisabledElement: boolean;
  isLeft?: boolean;
};

export type BatchCarouselClassNames = {
  sliderContainer?: string;
  sliderClassName?: string;
  slideClassName?: string;
  arrowsWrapper?: string;
  titleWrapper?: string;
  titleClassName?: string;
  allButtonClassName?: string;
};

export type BatchCarouselAllButton = {
  title?: string;
  onClick?: () => void;
};

export type BatchCarouselProps = Omit<SwiperOptions, 'spaceBetween'> & {
  link?: string;
  title?: string;
  language?: string;
  showDots?: boolean;
  children?: ReactNode;
  spaceBetween?: number;
  resetToFirstSlide?: boolean;
  showArrowsIfNoScroll?: boolean;
  allButton?: BatchCarouselAllButton;
  classNames?: BatchCarouselClassNames;
  LocalizedLink?: ComponentType;
  ShadowElementLeft?: ComponentType<ShadowElementProps>;
  ShadowElementRight?: ComponentType<ShadowElementProps>;
};
