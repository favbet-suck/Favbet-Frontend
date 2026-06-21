import React from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { IWideGameDotsProps } from './types';

import styles from './index.module.css';

export const WideGameDots: React.FC<IWideGameDotsProps> = ({
  dotsNumber,
  activeIndex
}) => {
  const indexesArray = [...Array(dotsNumber).keys()];

  return (
    <Box className={styles.dotsMenu} data-role="wide-game-dots-container">
      {indexesArray.map((index) => (
        <Box
          key={index}
          className={styles.dotWrapper}
          data-role="wide-game-dot-wrapper"
        >
          <Box
            className={clsx([
              styles.dot,
              index === activeIndex && styles.dotActive
            ])}
            data-role="wide-game-dot"
          />
        </Box>
      ))}
    </Box>
  );
};
