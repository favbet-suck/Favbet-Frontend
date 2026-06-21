import { forwardRef } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { SLIDE_TEST_ID_PREFIX } from './constants';
import { IMobileItemSlideProps } from './types';

import styles from './index.module.css';

export const MobileItemSlide = forwardRef<
  HTMLDivElement,
  IMobileItemSlideProps
>(({ logo, logoActive, isActive, label, gap, onClick, id }, ref) => (
  <Box
    ref={ref}
    data-role={`${isActive ? 'selected_' : ''}${SLIDE_TEST_ID_PREFIX}_${id}`}
    {...(gap ? { marginRight: gap } : {})}
    className={clsx([styles.mobileItem, isActive && styles.mobileItemActive])}
    align="center"
    direction="column"
    justify="between"
    onClick={onClick}
  >
    {logo && (
      <Box
        className={styles.categoryImgWrapper}
        margin="0 0 xs 0"
        align="center"
        justify="center"
        data-role={`${SLIDE_TEST_ID_PREFIX}_logoWrapper`}
      >
        <img
          className={styles.categoryImg}
          src={isActive ? logoActive : logo}
          alt=""
          data-role={`${SLIDE_TEST_ID_PREFIX}_logo`}
        />
      </Box>
    )}
    <Box align="center" className={styles.mobileItemTextWrapper}>
      <AText
        className={clsx([
          styles.mobileItemText,
          isActive && styles.mobileItemTextActive
        ])}
        breed="BU"
        size="xs"
        align="center"
        data-role={`${SLIDE_TEST_ID_PREFIX}_text`}
      >
        {label}
      </AText>
    </Box>
  </Box>
));
