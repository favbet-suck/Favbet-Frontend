import { AText, Box } from '@alf/uikit';
import { useBonusTitle } from '@namespace/bonuses';

import styles from './index.module.css';

export const BonusTitle = ({ bonus, ...props }) => {
  const title = useBonusTitle(bonus);

  return (
    <Box className={styles.titleWrapper}>
      <AText
        color="po_txt_color_1"
        breed="BU"
        size="m"
        {...props}
        className={styles.title}
      >
        {title}
      </AText>
    </Box>
  );
};
