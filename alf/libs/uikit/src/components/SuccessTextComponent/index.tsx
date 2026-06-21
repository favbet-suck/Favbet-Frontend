import { FC } from 'react';
import { Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

interface SuccessTextComponentProps {
  text: string;
}

export const SuccessTextComponent: FC<SuccessTextComponentProps> = ({
  text
}) => {
  return (
    <Box className={styles.wrapper}>
      <Icon
        name="icons/general/state/success"
        size="xl"
        className={styles.icon}
        color="accent_color_5"
      />
      <AText color="txt_color_7" breed="B" size="l">
        {text}
      </AText>
    </Box>
  );
};
