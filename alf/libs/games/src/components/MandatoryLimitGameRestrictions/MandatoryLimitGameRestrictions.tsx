import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes, useResponsibleGamblingV2 } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const MandatoryLimitGameRestrictions = () => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const { gamingActivity, responsibleGambling } = useGeneralRoutes();
  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();
  const redirectUrl =
    isResponsibleGamblingV2 && responsibleGambling
      ? responsibleGambling
      : gamingActivity;

  return (
    <Box
      className={styles.pageWrapper}
      align="center"
      padding="0 xl"
      gap="xxl"
      direction="column"
    >
      <Image name="general/game_restrictions" className={styles.img} />
      <Box gap="m" direction="column" align="center">
        <AText
          color="po_txt_color_3"
          breed="BU"
          size={isMobile ? 'l' : 'xl'}
          align="center"
        >
          {t('web.casino.unavailablegame.nonsetlimits.message')}
        </AText>
        <Button
          size="s"
          actionType="color3"
          intent="secondary"
          className={styles.link}
          component={LocalizedLink}
          to={redirectUrl}
        >
          {t('web.casino.unavailablegame.nonsetlimits.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default MandatoryLimitGameRestrictions;
