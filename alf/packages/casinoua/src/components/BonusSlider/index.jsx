import clsx from 'clsx';
import { BonusSliderV2 } from '@namespace/bonuses';
import { useDeviceStore } from '@namespace/device';

import styles from './index.module.css';

export const BonusSlider = (props) => {
  const { isDesktop } = useDeviceStore();

  return (
    <BonusSliderV2
      withCheckbox={true}
      bonusSwiperProps={{
        navigation: { arrows: isDesktop },
        arrow: isDesktop
          ? {
              size: 'm',
              name: 'icons/general/nav/back',
              leftClass: clsx(styles.sliderArrow, styles.sliderArrowLeft),
              rightClass: clsx(styles.sliderArrow, styles.sliderArrowRight)
            }
          : {}
      }}
      {...props}
    />
  );
};
