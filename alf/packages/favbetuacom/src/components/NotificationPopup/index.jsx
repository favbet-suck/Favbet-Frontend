import { useRef } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useNotificationPopup } from '@namespace/notification-center';

import styles from './index.module.css';

export const NotificationPopup = ({ notificationProps }) => {
  const { popup } = notificationProps;
  const { content, actionButtonUrl, actionButtonName } = popup;

  const { t } = useI18n();

  const notificationPopup = useRef(null);

  useFixScroll('notification-popup', notificationPopup, true);

  const { isShowPopup, popupImage, handleOnClickButton, handleClose } =
    useNotificationPopup(popup);

  if (!isShowPopup) {
    return null;
  }

  return (
    <>
      <Box
        gap="ms"
        padding="m ms"
        direction="column"
        ref={notificationPopup}
        className={clsx(styles.wrapper, {
          [styles.withImage]: popupImage
        })}
      >
        <AText
          size="l"
          breed="B"
          color="po_txt_color_2"
          className={styles.title}
        >
          {t('web.onboarding.popup.header')}
        </AText>
        {popupImage && (
          <img className={styles.image} src={popupImage} alt="News" />
        )}
        <AText align="center" size="m" breed="R" color="po_txt_color_1">
          {content}
        </AText>
        <Box gap="m" className={styles.buttonsWrapper}>
          <Button
            size="l"
            component={LocalizedLink}
            to={actionButtonUrl}
            onClick={handleOnClickButton}
          >
            {t(actionButtonName)}
          </Button>
          <Button size="l" intent="secondary" onClick={handleClose}>
            {t('web.onboarding.popup.close')}
          </Button>
        </Box>
      </Box>

      <div className={styles.layout} />
    </>
  );
};
