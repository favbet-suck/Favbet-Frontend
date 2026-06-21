import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type BetLimitNotificationProps = {
  message: { errorCode: string };
  onClose: () => void;
  notificationRef: React.RefObject<HTMLDivElement | null>;
  handleLinkToClick: () => void;
  errorData: {
    errorTextTranslationKey: string;
    linkTo?: string;
    linkTextTranslationKey?: string;
  };
};

export const BetLimitNotification: React.FC<BetLimitNotificationProps> = ({
  onClose,
  handleLinkToClick,
  notificationRef,
  errorData
}) => {
  const { t } = useI18n();

  const { errorTextTranslationKey, linkTo, linkTextTranslationKey } = errorData;

  return (
    <>
      <Box className={styles.notificationMobileBluer} />
      <Box className={styles.notification} ref={notificationRef}>
        <Icon
          className={styles.closeIcon}
          onClick={onClose}
          size="l"
          color="btn_close_light_color"
          name="icons/general/action/close"
        />
        <Box className={styles.notificationContent}>
          <Icon
            className={styles.infoIcon}
            size="l"
            color="notification_icon"
            name="icons/general/state/in-process"
          />
          <AText breed="R" color="txt_color_1" className={styles.text}>
            {t(errorTextTranslationKey)}
          </AText>

          {linkTo && linkTextTranslationKey && (
            <Button
              onClick={handleLinkToClick}
              intent="secondary"
              size="s"
              className={styles.linkToButton}
            >
              {t(linkTextTranslationKey)}
            </Button>
          )}
        </Box>
      </Box>
    </>
  );
};
