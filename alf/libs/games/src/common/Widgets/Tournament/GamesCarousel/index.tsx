import type { PropsWithChildren } from 'react';
import { Box, SwiperCarousel } from '@alf/uikit';

const DEFAULT_DELAY = 3;

type Props = PropsWithChildren<{
  delay?: number;
  spaceBetween?: number;
  classNames?: { wrapperCarousel?: string; carousel?: string };
}>;

export const GamesCarousel = ({
  delay = DEFAULT_DELAY,
  children,
  spaceBetween = 8,
  classNames = {}
}: Props) => {
  const { wrapperCarousel, carousel } = classNames;

  const hasNoChildren =
    !children || (Array.isArray(children) && children.length === 0);

  if (hasNoChildren) {
    return null;
  }

  return (
    <Box className={wrapperCarousel}>
      <SwiperCarousel
        className={carousel}
        rotationInterval={delay}
        circular={true}
        autoPlay={true}
        animationDuration={200}
        slidesPerView="auto"
        spaceBetween={spaceBetween}
        navigation={{
          arrows: false
        }}
        pauseRotationOnFocus={true}
      >
        {children}
      </SwiperCarousel>
    </Box>
  );
};
