import { useCallback, useEffect, useState } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory, useMatchPath } from '@namespace/router';
import { confirmBlockedEmailChange } from '@namespace/user';
import { getLobbyErrorMessage } from '../../../../utils/getLobbyErrorMessage';

export const useConfirmEmail = () => {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const { push } = useHistory();
  const { confirmEmailChange, home } = useGeneralRoutes();
  const { token } = useMatchPath([`${confirmEmailChange}/:token`]);

  const { t } = useI18n();
  const { errorNotification } = useNotifications();

  const confirmNewEmail = useCallback(async () => {
    const [error] = await asyncAttempt(confirmBlockedEmailChange, {
      token
    });

    if (error) {
      const errorMessage = getLobbyErrorMessage(error.errorCode);

      errorNotification(t(errorMessage));
      push(home);

      return;
    }

    setIsConfirmed(true);
  }, [token, errorNotification, t, push, home]);

  const onClose = useCallback(() => {
    push(home);
  }, [home, push]);

  useEffect(() => {
    confirmNewEmail();
  }, []);

  return {
    isConfirmed,
    onClose
  };
};
