import { SwiperOptions } from 'swiper/types';
import { IGamesConfig, IGameWithPlaceholder, OnGameClick } from '../../types';
import { IGameWrapperProps } from '../types';

type ClassNamesType = {
  cardItemClassName?: string;
  gameListCarouselSlider?: string;
};

export interface IGamesListCarouselWrapperProps {
  classNames?: ClassNamesType;
  className?: string;
  children: React.ReactNode;
  isFetching?: boolean;
  dataRolePrefix?: string;
  breakpoints?: Record<string | number, SwiperOptions>;
  slidesPerView?: number | 'auto';
}

export interface IGamesListCarouselProps
  extends Omit<
    IGameWrapperProps,
    | 'game'
    | 'className'
    | 'index'
    | 'isLoggedInUser'
    | 'liveRtpInfo'
    | 'showTags'
    | 'isDesktop'
    | 'casinoType'
    | 'gameTags'
    | 'showGameNames'
  > {
  games: IGameWithPlaceholder[];
  classNames?: ClassNamesType;
  className?: string;
  config?: IGamesConfig;
  onGameClick?: OnGameClick;
  isExternal?: boolean;
  isFetching?: boolean;
}
