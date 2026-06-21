import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';

import styles from './index.module.css';

type NotificationBodyProps = {
  title?: [string, string];
  body: [string, string];
  handleContinue: () => void;
  logout: () => void;
  responsibleGamblingV2: boolean;
  onClose: () => void;
};

export const NotificationBody = getPartnerComponent(
  ({
    title,
    body,
    handleContinue,
    logout,
    responsibleGamblingV2,
    onClose
  }: NotificationBodyProps) => {
    const { isDesktop } = useDeviceStore();
    const { t } = useI18n();
    return (
      <Box
        padding="s"
        direction="column"
        align="center"
        className={styles.notification}
      >
        {title && (
          <Box bottom="s">
            <AText
              breed="B"
              size={isDesktop ? 'l' : 'm'}
              className={styles.text}
              color="notification_txt_color_1"
              align="center"
            >
              {t(title[0], title[1])}
            </AText>
          </Box>
        )}

        <AText
          breed="R"
          size={isDesktop ? 'l' : 'm'}
          className={styles.text}
          color="notification_txt_color_1"
          align="center"
        >
          {t(body[0], body[1])}
        </AText>
        {responsibleGamblingV2 ? (
          <Icon
            onClick={onClose}
            size="s"
            name="icons/general/action/close"
            data-role="notification-close"
            className={styles.closeIcon}
          />
        ) : (
          <Box align="center" justify="center" top="s">
            <Button
              intent="primary"
              actionType="color4"
              size="s"
              onClick={handleContinue}
              className={styles.button}
            >
              {t('realityCheck.notice.continue')}
            </Button>
            <Button
              intent="secondary"
              actionType="color4"
              size="s"
              onClick={logout}
              className={styles.button}
            >
              {t('realityCheck.notice.logout')}
            </Button>
          </Box>
        )}
      </Box>
    );
  },
  ELEMENT_NAMES.NOTIFICATION_BODY
);
