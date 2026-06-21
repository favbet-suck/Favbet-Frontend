import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  JackpotContainerWrapperProps,
  JackpotContainerWrapperWithLogoProps
} from '../../types';

import styles from './index.module.css';

export const JackpotContainerWrapper = ({
  children,
  jackpotLevelsAmount
}: JackpotContainerWrapperProps) => {
  return (
    <Box
      className={clsx(
        styles.jackpotBannerContainer,
        jackpotLevelsAmount === 2 && styles.jackpotBannerContainer2Levels
      )}
      data-role="provider-jackpot-banner-inner-container"
    >
      <Box className={styles.bg} data-role="provider-jackpot-banner-bg" />
      {children}
    </Box>
  );
};

export const JackpotContainerWrapperWithLogo = ({
  children,
  logo,
  jackpotLevelsAmount
}: JackpotContainerWrapperWithLogoProps) => {
  return (
    <JackpotContainerWrapper jackpotLevelsAmount={jackpotLevelsAmount}>
      <img
        className={styles.jackpotLogo}
        draggable="false"
        src={logo}
        alt={logo}
        width="100%"
        height="100%"
        data-role="provider-jackpot-banner-logo-img"
      />
      {children}
    </JackpotContainerWrapper>
  );
};
