import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const TimerItem = ({ time, title }) => {
  return (
    <Box align="center" direction="column">
      <AText
        className={styles.dataItemTime}
        color="po_txt_color_1"
        align="center"
        breed="BU"
        size="l"
      >
        {time}
      </AText>
      <AText breed="R" size="2xs" color="po_txt_color_1">
        {title}
      </AText>
    </Box>
  );
};
