import { forwardRef } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const MethodCard = forwardRef(
  ({ isActive = false, setActiveMethod, name, icon, type }, ref) => {
    return (
      <Box
        className={clsx(styles.cardWrapper, isActive && styles.active)}
        align="center"
        direction="column"
        gap="s"
        onClick={setActiveMethod}
        ref={isActive ? ref : null}
      >
        <img
          alt=""
          src={`/minio/payadmitIconsPopup/${icon || type.toLowerCase()}.svg`}
          className={styles.icon}
        />
        <Box>
          <AText color="txt_color_1">{name}</AText>
        </Box>
      </Box>
    );
  }
);
