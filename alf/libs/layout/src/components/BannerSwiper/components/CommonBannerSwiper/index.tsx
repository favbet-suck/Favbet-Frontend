import { type ReactElement, useMemo } from 'react';
import { Box, Slide, SwiperCarousel } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { propsMerge, useGetImage, useGetThemeConfig } from '@namespace/themes';
import { useFilteredBannerSlides } from '../../../../hooks/useFilteredBannerSlides';
import { useImageHeightPercentage } from '../../hooks/useImageHeightPercentage';

import styles from './index.module.css';

type Props = {
  config: Record<string, unknown>;
  bannerType: string;
  swiperOptions?: Record<string, unknown>;
};

type SlideProps = React.ComponentProps<typeof Slide>;
type SlideData = SlideProps['slide'];
type BannerSlide = ReturnType<typeof useFilteredBannerSlides>[number];

export const CommonBannerSwiper = ({
  config,
  bannerType,
  swiperOptions = {}
}: Props): ReactElement | null => {
  const { home = '' } = useGeneralRoutes();
  const bannerConfig = useGetThemeConfig('Banner');
  const { language } = useI18n();

  const { slides = [], showOnlyFirstSlide = false } = propsMerge(
    config,
    bannerConfig
  ) as {
    slides?: BannerSlide[];
    showOnlyFirstSlide?: boolean;
  };

  const filteredSlides = useFilteredBannerSlides({
    slides,
    showOnlyFirstSlide
  });

  const imageHeightPercentage = useImageHeightPercentage({ bannerType });
  const getImgUrl = useGetImage();

  const handleClickOnMove: SlideProps['handleClickOnMove'] = () => {};

  const memoSlides = useMemo(
    () =>
      filteredSlides.map((slide, index) => (
        <Slide
          slide={slide as unknown as SlideData}
          index={index}
          key={slide.id}
          home={home}
          language={language}
          handleClickOnMove={handleClickOnMove}
          LocalizedLink={Box as SlideProps['LocalizedLink']}
          getImgUrl={getImgUrl}
          paddingBottom={{ paddingBottom: imageHeightPercentage }}
          classNames={{ slideSkeleton: styles.slideSkeleton }}
        />
      )),
    [imageHeightPercentage, filteredSlides, home, language, getImgUrl]
  );

  if (!memoSlides.length) {
    return null;
  }

  return (
    <SwiperCarousel key={language} autoPlay={false} {...swiperOptions}>
      {memoSlides}
    </SwiperCarousel>
  );
};
