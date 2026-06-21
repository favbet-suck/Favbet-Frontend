import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useOpenChat } from '@namespace/chats';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

export const BonusHunterContent = () => {
  const { t } = useI18n();
  const { openChat } = useOpenChat();

  const handleOpenChat = () => {
    openChat();
  };

  return (
    <Box align="center" direction="column" className={styles.wrapper}>
      <Box className={clsx([styles.bgImages, styles.bgLudomanImages])} />
      <Box className={styles.stopLogo} />

      <Box>
        <Box className={styles.warningBlock}>
          <AText
            breed="BU"
            align="center"
            className={styles.infoText}
            color="txt_color_4"
          >
            {t('web.smartico.blocked.1')}
            <AText
              breed="BU"
              align="center"
              className={styles.infoText}
              color="accent_color_4"
            >
              {t('web.smartico.blocked.2')}
            </AText>
            <AText
              breed="BU"
              align="center"
              className={styles.infoText}
              color="txt_color_4"
            >
              {t('web.smartico.blocked.3')}
            </AText>
          </AText>
        </Box>
      </Box>

      <Box className={styles.textContainer}>
        <AText breed="R" align="center" size="xl" color="txt_color_4">
          {t('web.smartico.blocked.subtext')}
        </AText>
      </Box>

      <Box className={styles.buttonContainer}>
        <Button
          onClick={handleOpenChat}
          fullWidth={true}
          intent="primary"
          isNextButton={true}
          actionType="color1"
          size="xl"
        >
          {t('web.bonuses.blocked.button')}
        </Button>
      </Box>
    </Box>
  );
};
