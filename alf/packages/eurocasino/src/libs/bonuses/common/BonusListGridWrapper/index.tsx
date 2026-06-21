import { FC, ReactNode } from 'react';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

type BonusListGridWrapperType = {
  children: ReactNode;
};

export const BonusListGridWrapper: FC<BonusListGridWrapperType> = ({
  children,
  ...rest
}) => {
  return (
    <Box className={styles.wrapper} {...rest}>
      {children}
    </Box>
  );
};
