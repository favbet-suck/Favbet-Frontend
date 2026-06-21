import React from 'react';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type LoadIconProps = {
  handleClick: React.MouseEventHandler<SVGSVGElement>;
};

export const LoadIcon = ({ handleClick }: LoadIconProps) => {
  return (
    <Box justify="center" align="center" className={styles.wrapper}>
      <Icon
        name="icons/general/action/counterclockwise"
        size="l"
        onClick={handleClick}
      />
    </Box>
  );
};
