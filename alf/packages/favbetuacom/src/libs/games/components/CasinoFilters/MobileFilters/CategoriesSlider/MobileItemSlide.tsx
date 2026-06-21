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
  ({ logo, isActive, logoActive, label, gap, onClick }, ref) => (
    <Box
      ref={ref}
      style={gap ? { marginRight: gap } : undefined}
      className={clsx([styles.mobileItem, isActive && styles.mobileItemActive])}
      align="center"
      direction="column"
      justify="between"
      onClick={onClick}
    >
      {logo && (
        <Box
          className={styles.categoryImgWrapper}
          margin="0 0 s 0"
          align="center"
          justify="center"
        >
          <img
            className={styles.categoryImg}
            src={isActive ? logoActive : logo}
            alt=""
          />
          {/* active logo used ad lobby logo in another color */}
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
        >
          {label}
        </AText>
      </Box>
    </Box>
  )
);
