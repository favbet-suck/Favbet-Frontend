import clsx from 'clsx';
import { Box, DOTS_TYPE, SwiperCarousel } from '@alf/uikit';

import styles from './index.module.css';

const EventsSlider = ({
  children = null,
  sliderOptions = {},
  className = '',
  classNames = {},
  arrowOptions = {},
  navigationOptions = {},
  isBulletsEnabled = false,
  isArrowsEnabled = false,
  ...props
}) => {
  const { leftArrowClassName = '', rightArrowClassName = '' } = classNames;

  return (
    <Box className={styles.sliderContainer}>
      <SwiperCarousel
        className={className}
        arrow={{
          name: 'icons/general/nav/back',
          leftClass: clsx([
            styles.prevNext,
            styles.leftBtn,
            isBulletsEnabled && styles.prevNextWithDots,
            leftArrowClassName
          ]),
          rightClass: clsx([
            styles.prevNext,
            styles.rightBtn,
            isBulletsEnabled && styles.prevNextWithDots,
            rightArrowClassName
          ]),
          background: `${styles.background}`,
          ...arrowOptions
        }}
        spaceBetween={8}
        navigation={{
          arrows: isArrowsEnabled,
          ...(isBulletsEnabled && {
            dots: { type: DOTS_TYPE.SMALL }
          }),
          ...navigationOptions
        }}
        slidesPerView="auto"
        {...sliderOptions}
        {...props}
      >
        {children}
      </SwiperCarousel>
    </Box>
  );
};

export default EventsSlider;
