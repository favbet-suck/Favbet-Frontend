import { useEffect } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common/src/constants';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useHistory } from '@namespace/router';
import addUserToBonusModel from '../../api/addUserToBonusModel';
import { useIsLoggedIn, useUserStore } from '../../store';

export const useUserBonusModel = () => {
  const isLoggedIn = useIsLoggedIn();
  const userId = useUserStore('id');
  const { errorNotification, successNotification } = useNotifications();
  const { t } = useI18n();
  const { pathname } = useLocation();
  const { push } = useHistory();
  const { login } = useGeneralRoutes();

  useEffect(() => {
    window.AddUserBonusModel = (bonusModelId) => {
      if (isLoggedIn) {
        addUserToBonusModel({ userId, bonusModelId })
          .then(({ response }) => {
            if (response) {
              successNotification(t('user.bonusModel.success'));
            } else {
              errorNotification(t('user.bonusModel.error'));
            }
          })
          .catch(() => errorNotification(t('user.bonusModel.error')));
      } else {
        push(`${login}?${REDIRECT_PARAM}${pathname}`);
      }
    };
  }, [userId]);
};
