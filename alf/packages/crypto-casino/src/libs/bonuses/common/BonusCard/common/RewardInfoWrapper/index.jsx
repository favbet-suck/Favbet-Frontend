import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const RewardInfoWrapper = ({
  removeDecor = false,
  children,
  classNames = {}
}) => {
  const { wrapperClassName = '', containerClassName = '' } = classNames;

  return (
    <Box
      justify="center"
      align="center"
      className={clsx(styles.wrapper, wrapperClassName)}
    >
      {!removeDecor && <hr className={styles.decor} />}
      <Box className={clsx(styles.container, containerClassName)}>
        {children}
      </Box>
    </Box>
  );
};
