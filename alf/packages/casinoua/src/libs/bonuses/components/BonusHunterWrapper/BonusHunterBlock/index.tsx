import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

import styles from './index.module.css';

export const BonusHunterBlock = () => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();

  return (
    <Box direction="column" align="center" justify="center" padding="xxl m">
      <Image
        className={styles.image}
        data-role="bonuses-v2-bonus-hunter-image"
        name="general/stop"
      />
      <Box padding="m 0 ms 0" align="center" className={styles.infoTextWrapper}>
        <AText align="center">
          <AText
            breed="BU"
            align="center"
            className={styles.infoTextPart}
            color="txt_color_4"
            size={isMobile ? 'xl' : '4xl'}
          >
            {t('web.bonuses.blocked.1')}
          </AText>

          <AText
            breed="BU"
            align="center"
            className={styles.infoTextPart}
            color="accent_color_4"
            size={isMobile ? 'xl' : '4xl'}
          >
            {t('web.bonuses.blocked.2')}
          </AText>
          <AText
            breed="BU"
            align="center"
            className={styles.infoTextPart}
            color="txt_color_4"
            size={isMobile ? 'xl' : '4xl'}
          >
            {t('web.bonuses.blocked.3')}
          </AText>
        </AText>
      </Box>
      <Box padding="0 0 ms" align="center">
        <AText size={isMobile ? 'l' : '2xl'} color="txt_color_4" align="center">
          {t('web.bonuses.blocked.subtext')}
        </AText>
      </Box>
      <Box>
        <Button
          data-testid="show-support-button"
          size="xl"
          intent="primary"
          onClick={window.ShowSupport}
        >
          <Box align="center">
            <AText breed="B" size="xl">
              {t('web.bonuses.blocked.button')}
            </AText>
            <Box padding="0 0 0 xs">
              <Icon size="xl" name="icons/general/arrow-right" />
            </Box>
          </Box>
        </Button>
      </Box>
    </Box>
  );
};
