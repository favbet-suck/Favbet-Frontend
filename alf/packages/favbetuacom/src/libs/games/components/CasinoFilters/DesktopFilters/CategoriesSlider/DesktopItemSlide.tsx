import { forwardRef } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { SLIDE_TEST_ID_PREFIX } from './constants';
import { IDesktopItemSlideProps } from './types';

import styles from './index.module.css';

export const DesktopItemSlide = forwardRef<
  HTMLDivElement,
  IDesktopItemSlideProps
>(({ logo, isActive, label, onClick, id, logoActive }, ref) => (
  <Box align="center" className={styles.desktopItemWrapper}>
    <Box
      className={clsx([
        styles.desktopItem,
        isActive && styles.desktopItemActive
      ])}
      justify="center"
      align="center"
      ref={ref}
      onClick={onClick}
      data-role={`${isActive ? 'selected_' : ''}${SLIDE_TEST_ID_PREFIX}_${id || 'all'}`}
    >
      {logo || (isActive && logoActive) ? (
        <Box
          className={styles.categoryImgWrapper}
          margin="0 s 0 0"
          align="center"
          justify="center"
          data-role={`${SLIDE_TEST_ID_PREFIX}_logoWrapper`}
        >
          <img
            className={styles.categoryImg}
            alt=""
            src={isActive ? logoActive : logo}
            data-role={`${SLIDE_TEST_ID_PREFIX}_logo`}
          />
        </Box>
      ) : null}
      <AText
        className={clsx([
          styles.desktopItemText,
          isActive && styles.desktopItemTextActive
        ])}
        size="m"
        breed={isActive ? 'BU' : 'RU'}
        data-role={`${SLIDE_TEST_ID_PREFIX}_text`}
      >
        {label}
      </AText>
    </Box>
  </Box>
));
