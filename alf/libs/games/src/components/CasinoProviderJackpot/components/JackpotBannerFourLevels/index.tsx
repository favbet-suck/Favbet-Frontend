import { Box } from '@alf/uikit';
import { JackpotBannerWithLevelsProps } from '../../types';
import { JackpotContainerWrapperWithLogo } from '../JackpotContainerWrapper';

import styles from './index.module.css';

export const JackpotBannerFourLevels = ({
  jackpots,
  logo
}: JackpotBannerWithLevelsProps) => {
  return (
    <JackpotContainerWrapperWithLogo logo={logo} jackpotLevelsAmount={4}>
      <Box className={styles.jackpots4LevelsContainer}>{jackpots}</Box>
    </JackpotContainerWrapperWithLogo>
  );
};
