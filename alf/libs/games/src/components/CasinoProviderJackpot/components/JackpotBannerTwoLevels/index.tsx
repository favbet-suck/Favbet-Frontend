import { Box } from '@alf/uikit';
import { JackpotBannerWithLevelsProps } from '../../types';
import { JackpotContainerWrapperWithLogo } from '../JackpotContainerWrapper';

import styles from './index.module.css';

export const JackpotBannerTwoLevels = ({
  jackpots,
  logo
}: JackpotBannerWithLevelsProps) => {
  return (
    <JackpotContainerWrapperWithLogo logo={logo} jackpotLevelsAmount={2}>
      <Box className={styles.jackpots2LevelsContainer}>{jackpots}</Box>
    </JackpotContainerWrapperWithLogo>
  );
};
