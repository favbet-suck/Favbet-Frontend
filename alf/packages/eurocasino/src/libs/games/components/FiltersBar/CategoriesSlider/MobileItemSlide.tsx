import { forwardRef } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

type MobileItemSlideProps = {
  logo?: string;
  logoActive?: string;
  isActive?: boolean;
  label: string;
  gap?: string;
  onClick?: () => void;
};

export const MobileItemSlide = forwardRef<HTMLDivElement, MobileItemSlideProps>(
  ({ logo, logoActive, isActive, label, gap, onClick }, ref) => (
    <Box
      ref={ref}
      style={gap ? { marginRight: gap } : undefined}
      className={clsx([styles.mobileItem, isActive && styles.mobileItemActive])}
      align="center"
      justify="between"
      onClick={onClick}
    >
      {logo && (
        <Box
          className={styles.categoryImgWrapper}
          align="center"
          justify="center"
        >
          <img
            className={styles.categoryImg}
            src={isActive ? logoActive : logo}
            alt=""
          />
        </Box>
      )}
      <Box align="center" className={styles.mobileItemTextWrapper}>
        <AText
          className={clsx([
            styles.mobileItemText,
            isActive && styles.mobileItemTextActive
          ])}
          breed="B"
          size="m"
          align="center"
        >
          {label}
        </AText>
      </Box>
    </Box>
  )
);
