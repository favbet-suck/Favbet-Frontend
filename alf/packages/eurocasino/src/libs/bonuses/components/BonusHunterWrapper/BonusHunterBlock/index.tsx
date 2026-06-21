import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const BonusHunterBlock = () => {
  const { t } = useI18n();

  return (
    <Box
      direction="column"
      align="center"
      justify="center"
      className={styles.wrapper}
    >
      <Image
        className={styles.image}
        data-role="bonuses-v2-bonus-hunter-image"
        name="general/stop"
      />
      <Box padding="lg 0 0 0" align="center" className={styles.infoTextWrapper}>
        <AText
          breed="BU"
          align="center"
          className={styles.infoTextPart}
          color="state_info"
          size="xl"
        >
          {t('web.bonuses.blocked.1')}
        </AText>
      </Box>
    </Box>
  );
};
