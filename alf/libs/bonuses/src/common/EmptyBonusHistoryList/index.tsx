import { AText, Box } from '@alf/uikit';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const EmptyBonusHistoryList = ({
  title = '',
  className = ''
}: {
  title: string;
  className?: string;
}) => (
  <Box
    direction="column"
    justify="start"
    align="center"
    className={`${styles.wrap} ${className}`}
    data-role="empty-bonus-history-list"
  >
    <Image
      name="general/no_data"
      className={styles.icon}
      alt={title}
      data-role="empty-bonus-history-image"
    />
    <AText
      breed="RU"
      size="m"
      color="bg_color_4"
      className={styles.text}
      data-role="empty-bonus-history-title"
    >
      {title}
    </AText>
  </Box>
);
