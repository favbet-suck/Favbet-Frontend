import clsx from 'clsx';
import { BonusSliderV2 } from '@namespace/bonuses';

import styles from './index.module.css';

export const BonusSlider = (props) => {
  const swiperProps = {
    navigation: { arrows: true },
    arrow: {
      size: 's',
      name: 'icons/general/nav/back',
      leftClass: clsx(styles.sliderArrow, styles.sliderArrowLeft),
      rightClass: clsx(styles.sliderArrow, styles.sliderArrowRight)
    }
  };

  return (
    <BonusSliderV2
      classNames={{
        sliderClassName: styles.slider,
        titleClassName: styles.sliderTitle,
        contentClassName: styles.sliderContent
      }}
      bonusSwiperProps={swiperProps}
      freeSpinSwiperProps={swiperProps}
      {...props}
    />
  );
};
