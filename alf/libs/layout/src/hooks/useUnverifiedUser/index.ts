import { useEffect } from 'react';
import { DOCUMENT_STATUSES } from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { useDocumentsStatus } from '@namespace/user/src/store';

export const useUnverifiedUser = () => {
  const { customNotification } = useNotifications();
  const {
    isShowVerificationNotification = false,
    isFreeToPlayWithoutVerifiedDocsOptions: { ignoreForNotification } = {},
    isFreeToPlayWithoutVerifiedDocs = true
  } = useOtherSettings();
  const { verified, status, isDefaultRegisteredUser } = useDocumentsStatus();

  useEffect(() => {
    const canShowByFreeToPlayConfig = ignoreForNotification
      ? false
      : isFreeToPlayWithoutVerifiedDocs;

    if (
      !isShowVerificationNotification &&
      !(
        verified ||
        canShowByFreeToPlayConfig ||
        [DOCUMENT_STATUSES.PENDING, DOCUMENT_STATUSES.VERIFIED].includes(status)
      ) &&
      !(canShowByFreeToPlayConfig && !isDefaultRegisteredUser)
    ) {
      customNotification({
        notificationType: NOTIFICATION_TYPES.UNVERIFIED_USER,
        timeout: null
      });
    }
  }, [isFreeToPlayWithoutVerifiedDocs, verified, customNotification, status]);
};
