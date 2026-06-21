import React from 'react';
import { SwiperOptions } from 'swiper/types';
import { GamesSectionHeaderProps } from '../../../GamesSectionHeader/types';
import { IAnotherCasinoTypeItemProps } from '../AnotherCasinoTypeItem/types';

export interface IAnotherCasinoTypeListProps {
  feedName: string;
  gamesServiceUrl: string;
  headerComponent: React.FC<GamesSectionHeaderProps>;
  itemComponent: React.FC<IAnotherCasinoTypeItemProps>;
  classNames?: {
    carouselOverride?: string;
    widgetWrapperOverride?: string;
    anotherCasinoTypeDesktopScrollableWidgetOverride?: string;
  };
  logoImg?: string;
  analyticOpenCategory?: (categoryName: string) => void;
  analyticOpenViewAll?: () => void;
  showArrows?: boolean;
  slidesPerView?: number | 'auto' | undefined;
  breakpoints?: Record<string | number, SwiperOptions> | undefined;
  spaceBetween?: number;
  limit: number;
  isDesktopHorizontalScroll?: boolean;
}
