import { useEffect, useRef } from 'react';
import { confirmEmail, ERROR_TRANSLATIONS } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory, useMatchPath } from '@namespace/router';
import { userActions, useUserInfoLoaded } from '@namespace/user/src/store';

const { FETCH_USER_DATA } = userActions;

const onToken = async ({
  tokenId,
  notifications,
  translations,
  refetchUser
}) => {
  const response = await confirmEmail(tokenId);

  if (!response) {
    return;
  }

  if (response.status === 'success') {
    notifications.successNotification(translations.success);

    refetchUser();
  } else {
    const error = translations.error(response.errorCode);
    notifications.errorNotification(error);
  }
};

export const EmailVerification = () => {
  const { replace } = useHistory();
  const { profilePage, emailVerification } = useGeneralRoutes();
  const { token } = useMatchPath([`${emailVerification}/:token`]);
  const { successNotification, errorNotification } = useNotifications();
  const { t } = useI18n();
  const { userInfoLoaded } = useUserInfoLoaded();
  const isTokenHandledRef = useRef(false);

  useEffect(() => {
    if (token && userInfoLoaded && !isTokenHandledRef.current) {
      isTokenHandledRef.current = true;

      replace(profilePage);
      onToken({
        tokenId: token,
        notifications: { successNotification, errorNotification },
        refetchUser: FETCH_USER_DATA,
        translations: {
          success: t('web.personaloffice.profile.updateemail.success'),
          error: (code) => t(ERROR_TRANSLATIONS[code])
        }
      });
    }
  }, [
    errorNotification,
    profilePage,
    replace,
    successNotification,
    t,
    token,
    userInfoLoaded
  ]);

  return null;
};
