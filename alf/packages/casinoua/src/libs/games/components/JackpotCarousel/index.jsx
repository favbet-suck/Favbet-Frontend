import { useMemo } from 'react';
// import clsx from 'clsx';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import { GamesHeader } from '../GamesSection/GamesHeader';
import { SingleJackpotCard } from './SingleJackpotCard';

import styles from './index.module.css';

export const JackpotCarousel = ({
  preparedJackpotsCategories,
  casinoType,
  rotationSpeed
}) => {
  const { isDesktop } = useDeviceStore();
  const rotationInterval = Number.isNaN(Number(rotationSpeed))
    ? 0
    : Number(rotationSpeed);

  const jackpotSlides = useMemo(
    () =>
      preparedJackpotsCategories.map((jackpotCategory) => (
        <SingleJackpotCard
          key={jackpotCategory.id}
          jackpotCategory={jackpotCategory}
          casinoType={casinoType}
        />
      )),
    [preparedJackpotsCategories, casinoType]
  );

  return isDesktop ? (
    <Box data-role="jackpot-widget-desktop-slider-wrapper">
      <SwiperCarousel
        className={styles.jackpotsCarousel}
        rotationInterval={rotationInterval}
        headerComponent={
          <GamesHeader
            logoComponent={
              <Icon name="icons/categories/exclusives" color="accent_color_4" />
            }
            withSliderArrow={true}
            title="web.games.widget.jackpots.slider"
          />
        }
        navigation={{
          arrows: false
        }}
        // arrow={{
        //   name: 'icons/general/nav/back',
        //   leftClass: clsx([styles.sliderArrow]),
        //   rightClass: clsx([styles.sliderArrow, styles.sliderArrowRight]),
        //   size: 'm',
        //   isHideAtEdge: !rotationInterval
        // }}
        circular={!!rotationInterval}
        autoPlay={!!rotationInterval}
        pauseRotationOnFocus={true}
        animationDuration={200}
        slidesPerView="auto"
        spaceBetween={16}
        carouselName="jackpots-widget"
      >
        {jackpotSlides}
      </SwiperCarousel>
    </Box>
  ) : (
    <Box direction="column">
      <GamesHeader
        logoComponent={
          <Icon name="icons/categories/exclusives" color="accent_color_4" />
        }
        withSliderArrow={true}
        title="web.games.widget.jackpots.slider"
      />
      <Box
        className={styles.fancyJackpotsCarouselMobile}
        data-role="jackpot-widget-mobile-slider"
      >
        {jackpotSlides}
      </Box>
    </Box>
  );
};
