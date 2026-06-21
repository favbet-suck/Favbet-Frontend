import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { CustomSliderArrowsProps, SingleCustomSliderArrowProps } from './types';

import styles from './index.module.css';

const SingleCustomSliderArrow = ({
  type,
  onClick,
  isDisabled
}: SingleCustomSliderArrowProps) => {
  return (
    <Box
      onClick={onClick}
      data-role={`custom-slider-arrow_${type}`}
      align="center"
      justify="center"
      padding="mxs"
      className={clsx([
        styles.arrowIconContainer,
        isDisabled && styles.disabled
      ])}
    >
      <Icon
        size="s"
        color="accent_color_3"
        name={
          type === 'left'
            ? 'icons/general/nav/back'
            : 'icons/general/nav/next-nav'
        }
      />
    </Box>
  );
};

export const CustomSliderArrows = ({
  onClickArrowLeft,
  onClickArrowRight,
  arrowActiveStatus
}: CustomSliderArrowsProps) => {
  const { isScrollLeftImpossible, isScrollRightImpossible } =
    arrowActiveStatus ?? {};

  return (
    <Box align="center" gap="xs" className={styles.sliderArrowBlock}>
      <SingleCustomSliderArrow
        type="left"
        onClick={onClickArrowLeft}
        isDisabled={isScrollLeftImpossible}
      />
      <SingleCustomSliderArrow
        type="right"
        onClick={onClickArrowRight}
        isDisabled={isScrollRightImpossible}
      />
    </Box>
  );
};
