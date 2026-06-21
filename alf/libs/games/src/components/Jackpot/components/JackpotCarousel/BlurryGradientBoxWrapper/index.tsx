import type { PropsWithChildren } from 'react';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const BlurryGradientBoxWrapper = ({ children }: PropsWithChildren) => {
  return (
    <Box
      className={styles.blurryGradientBox}
      data-role="blurry-gradient-wrapper"
    >
      {children}
    </Box>
  );
};
