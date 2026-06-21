import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const NotificationBody = ({ title, body, handleContinue, logout }) => {
  const { t } = useI18n();
  return (
    <Box direction="column" className={styles.notification}>
      {title && (
        <Box bottom="xs">
          <AText breed="B" size="m" color="notification_txt_color_1">
            {t(...title)}
          </AText>
        </Box>
      )}

      <AText breed="R" size="m" color="notification_txt_color_1">
        {t(...body)}
      </AText>
      <Box direction="column" justify="center" top="s" gap="s">
        <Button
          intent="secondary"
          actionType="color3"
          size="m"
          onClick={handleContinue}
          className={styles.button}
        >
          {t('realityCheck.notice.continue')}
        </Button>
        <Button
          intent="quaternary"
          actionType="color3"
          size="m"
          onClick={logout}
          className={styles.button}
        >
          {t('realityCheck.notice.logout')}
        </Button>
      </Box>
    </Box>
  );
};
