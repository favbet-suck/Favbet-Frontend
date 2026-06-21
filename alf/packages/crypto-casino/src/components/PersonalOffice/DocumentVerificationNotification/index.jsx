import { useCallback, useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

export const DocumentVerificationNotification = ({ onClose }) => {
  const email = useUserStore('email');
  const rootRef = useRef();
  const { t } = useI18n();
  const { push } = useHistory();
  const generalRoutes = useGeneralRoutes();
  useFixScroll('DocumentVerificationPopup', rootRef, true);
  const { verificationToasts: { notVerifiedUserToastRoute } = {} } =
    useOtherSettings();
  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true
  });
  const currentRoute =
    generalRoutes[notVerifiedUserToastRoute ?? 'profileDocuments'];

  const isDocumentRequiredOther =
    DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER ===
    documentStatusFormatStatus;

  const onPopupClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const onAccept = useCallback(() => {
    push(currentRoute);
    onClose();
  }, [onClose, currentRoute]);

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.container
      }}
      onClick={onPopupClose}
    >
      <Box
        ref={rootRef}
        className={styles.notificationContainer}
        direction="column"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.closeIcon}>
          <Icon
            size="l"
            name="icons/general/action/close"
            color="txt_color_4"
            onClick={onPopupClose}
          />
        </div>
        <Image
          className={styles.bonusImage}
          name="general/not_verified_dark"
          alt="bonus image"
        />
        <AText
          size="l"
          breed="B"
          color="po_txt_color_1"
          align="center"
          className={styles.title}
        >
          {t(
            `web.notifications.verification.additionalinfo.${
              isDocumentRequiredOther ? 'other' : 'notother'
            }.title`
          )}
        </AText>
        <AText size="m" breed="R" align="center" color="po_txt_color_1">
          {t(
            `web.notifications.verification.additionalinfo.${
              isDocumentRequiredOther ? 'other' : 'notother'
            }.body`,
            [email]
          )}
        </AText>
        {!isDocumentRequiredOther && (
          <Box justify="center" align="center">
            <Button
              className={styles.button}
              onClick={onAccept}
              actionType="color1"
              size="l"
              intent="primary"
            >
              {t(
                'web.notifications.verification.additionalinfo.notother.button'
              )}
            </Button>
          </Box>
        )}
      </Box>
    </Overlay>
  );
};
