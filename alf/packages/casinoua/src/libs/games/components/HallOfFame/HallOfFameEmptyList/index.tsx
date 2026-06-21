import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const HallOfFameEmptyList = () => {
  const { t } = useI18n();
  const { home } = useGeneralRoutes();

  return (
    <Box className={styles.wrapper} align="center" direction="column" gap="ms">
      <Box className={styles.bg} />
      <Image
        className={styles.hallOfFameEmptyIcon}
        name="general/hall_of_fame"
        alt="placeholderImage"
      />
      <AText
        className={styles.placeholderText}
        breed="BU"
        color="txt_color_1"
        align="center"
      >
        {t(`web.halloffame.nowin.text`)}
      </AText>
      <Button
        component={LocalizedLink}
        to={home}
        className={styles.button}
        isNextButton={true}
        size="xl"
      >
        {t('web.halloffame.nowin.button')}
      </Button>
    </Box>
  );
};
