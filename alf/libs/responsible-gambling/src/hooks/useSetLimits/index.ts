import { useCallback, useState } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { userActions } from '@namespace/user/src/store';
import { setLimits } from '../../api/limits';
import { responsibleGamblingActions } from '../../store/actions';

const { FETCH_USER_DATA } = userActions;
const { FETCH_LIMITS } = responsibleGamblingActions;

const useSetLimits = () => {
  const [isFetching, setIsFetching] = useState(false);

  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();

  const updateLimits = useCallback(
    async <T>(body: T, successNotificationMessage?: string) => {
      setIsFetching(true);

      const [error, result] = await asyncAttempt(setLimits, body as object);

      FETCH_USER_DATA();
      FETCH_LIMITS();

      if (error) {
        console.error(error);
        errorNotification(t('responsibleGambling.limits.saveError'));
      } else {
        const message =
          successNotificationMessage ||
          'web.notification.responsiblegambling.limitset';

        successNotification(t(message));
      }

      setIsFetching(false);
      return result;
    },
    [errorNotification, t, successNotification]
  );

  return {
    updateLimits,
    isFetching
  };
};

export default useSetLimits;
