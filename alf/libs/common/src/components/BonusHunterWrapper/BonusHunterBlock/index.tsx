import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const BonusHunterBlock = ({ text }: { text: string }) => {
  const { isMobile } = useDeviceStore();

  return (
    <Box
      className={styles.wrapper}
      direction="column"
      align="center"
      justify="center"
      data-role="bonus-hunter-block"
    >
      <Image
        className={styles.image}
        data-role="bonus-hunter-image"
        name="general/bonus_hunter"
      />
      <AText
        size={isMobile ? '2xl' : '3xl'}
        data-role="bonus-hunter-text"
        color="txt_color_7"
        breed="BU"
        align="center"
      >
        {text}
      </AText>
    </Box>
  );
};
