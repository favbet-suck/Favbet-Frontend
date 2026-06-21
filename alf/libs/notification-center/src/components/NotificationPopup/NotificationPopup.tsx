import { useRef } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNotificationPopup } from '../../hooks';
import { NotificationPopupsDetails } from '../../store';

import styles from './index.module.css';

type NotificationPopupProps = {
  notificationProps: {
    popup: NotificationPopupsDetails;
  };
};

export const NotificationPopup = ({
  notificationProps
}: NotificationPopupProps) => {
  const { popup } = notificationProps;
  const { content, actionButtonUrl, actionButtonName } = popup;

  const { t } = useI18n();

  const notificationPopup = useRef<HTMLElement>(null);

  useFixScroll('notification-popup', notificationPopup, true);

  const { isShowPopup, popupImage, handleOnClickButton, handleClose } =
    useNotificationPopup(popup);

  if (!isShowPopup) {
    return null;
  }

  return (
    <>
      <Box
        ref={notificationPopup}
        className={clsx(styles.wrapper, popupImage && styles.withImage)}
        direction="column"
      >
        <Box className={styles.title} align="center" justify="between">
          <AText size="l" breed="B" color="po_txt_color_2">
            {t('web.onboarding.popup.header')}
          </AText>
          <Icon
            size="l"
            className={styles.close}
            onClick={handleClose}
            name="icons/general/action/close"
            color="po_txt_color_2"
          />
        </Box>
        <Box className={styles.contentWrapper} direction="column">
          {popupImage && (
            <img
              className={styles.image}
              src={popupImage}
              alt="Onboarding popup"
            />
          )}
          <AText
            className={styles.content}
            size="m"
            breed="R"
            color="txt_color_3"
          >
            {content}
          </AText>
          <Button
            size="l"
            fullWidth={true}
            component={LocalizedLink}
            to={actionButtonUrl}
            onClick={handleOnClickButton}
          >
            {t(actionButtonName)}
          </Button>
        </Box>
      </Box>
      <div className={styles.layout} />
    </>
  );
};
