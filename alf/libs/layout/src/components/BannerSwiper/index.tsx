import type { ComponentType } from 'react';
import { CasinoBannerSwiper } from './components/CasinoBannerSwiper';
import { CommonBannerSwiper } from './components/CommonBannerSwiper';

type SwiperOptions = Record<string, unknown>;

type BannerSwiperClassNames = Record<string, string>;

type BannerSwiperConfig = Record<string, unknown>;

type BannerSwiperInnerProps = {
  config: BannerSwiperConfig;
  bannerType: string;
  swiperOptions: SwiperOptions;
  classNames: BannerSwiperClassNames;
};

type BannerSwiperProps = {
  config: BannerSwiperConfig;
  bannerType: string;
  isCasinoType: boolean;
  commonSwiperOptions?: SwiperOptions;
  casinoSwiperOptions?: SwiperOptions;
  classNames?: BannerSwiperClassNames;
};

export const BannerSwiper = ({
  config,
  bannerType,
  isCasinoType,
  commonSwiperOptions = {},
  casinoSwiperOptions = {},
  classNames = {}
}: BannerSwiperProps) => {
  const Component = (
    isCasinoType ? CasinoBannerSwiper : CommonBannerSwiper
  ) as ComponentType<BannerSwiperInnerProps>;

  return (
    <Component
      config={config}
      bannerType={bannerType}
      swiperOptions={isCasinoType ? casinoSwiperOptions : commonSwiperOptions}
      classNames={classNames}
    />
  );
};
