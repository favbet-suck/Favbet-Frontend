import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

type ButtonBadgeProps = {
  text: string;
};

export const ButtonBadge = ({ text }: ButtonBadgeProps) => {
  return (
    <Box className={styles.badgeWrapper}>
      <AText breed="BU" color="tag_txt_1" className={styles.badgeContent}>
        {text}
      </AText>
    </Box>
  );
};
