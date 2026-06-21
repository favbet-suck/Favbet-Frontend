import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useOpenChat } from '@namespace/chats';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

export const LudomanContent = () => {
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
        <Box className={styles.smallWarningBlock}>
          <AText
            breed="BU"
            align="center"
            className={styles.infoText}
            color="txt_color_4"
          >
            {t('web.games.ludoman.forbidden.1')}
            <AText
              breed="BU"
              align="center"
              className={styles.infoText}
              color="accent_color_4"
            >
              {t('web.games.ludoman.forbidden.2')}
            </AText>
            <AText
              breed="BU"
              align="center"
              className={styles.infoText}
              color="txt_color_4"
            >
              {t('web.games.ludoman.forbidden.3')}
            </AText>
          </AText>
        </Box>
      </Box>

      <Box className={styles.textContainer}>
        <AText
          breed="R"
          align="center"
          color="txt_color_4"
          className={styles.infoSubText}
        >
          {t('web.games.ludoman.forbidden.subtext')}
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
