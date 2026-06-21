import { FC } from 'react';
import clsx from 'clsx';
import { Box } from '../Box';
import { DOTS_TYPE, POSITION_TYPES } from './constants';

import styles from './index.module.css';

interface DotsConfig {
  position?: string;
  background?: boolean;
  type?: string;
  classNames?: {
    general?: string;
    dotWrapper?: string;
    dot?: string;
    activeDot?: string;
  };
  dotsContainerClassName?: string;
}

interface DotsProps {
  dotsNumber: number;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  hideFirstItem?: boolean;
  config?: DotsConfig;
  className?: string;
  'data-role'?: string;
}

export const Dots: FC<DotsProps> = ({
  dotsNumber,
  activeIndex,
  setActiveIndex,
  hideFirstItem = false,
  config = {},
  className,
  'data-role': dataRole
}) => {
  const indexesArray = [...Array(dotsNumber).keys()];
  if (hideFirstItem) {
    indexesArray.shift(); // preserve original index numbers
  }
  const {
    position = POSITION_TYPES.OUTSIDE,
    background = false,
    type = DOTS_TYPE.DEFAULT,
    classNames,
    dotsContainerClassName
  } = config;

  return (
    <Box
      data-role={`${dataRole}-dots`}
      className={clsx([
        styles.dotsMenu,
        position === POSITION_TYPES.INSIDE
          ? styles.dotsInside
          : styles.dotsOutside,
        background && styles.withBackground,
        className,
        classNames?.general,
        dotsContainerClassName
      ])}
    >
      {indexesArray.map((index) => (
        <Box
          key={index}
          className={clsx(
            styles[`${type}_wrapper`],
            classNames?.dotWrapper,
            styles?.dotWrapper
          )}
          onClick={() => setActiveIndex(index)}
        >
          <Box
            data-role={
              index === activeIndex ? `${dataRole}-dots-active` : undefined
            }
            className={clsx([
              styles[`${type}_dot`],
              index === activeIndex && styles[`${type}_dotActive`],
              classNames?.dot,
              index === activeIndex && classNames?.activeDot
            ])}
          />
        </Box>
      ))}
    </Box>
  );
};
