import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const TournamentsLiveTag = ({ className, title }) => {
  const { t } = useI18n();

  return (
    <Box
      padding="xxs xs"
      className={clsx([styles.liveTagWrapper, className])}
      align="center"
    >
      <Box className={styles.tagEllipse} margin="0 xxs 0 0" />
      <AText
        breed="BU"
        size="2xs"
        color="header_balance_txt"
        className={styles.tagText}
      >
        {t(title)}
      </AText>
    </Box>
  );
};
