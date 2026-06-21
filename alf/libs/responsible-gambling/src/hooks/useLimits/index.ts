import { useCallback } from 'react';
import { isEmpty } from 'ramda';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { NewLimitData, UserLimitPeriod } from '../../components/Limits/types';
import { LIMIT_TYPES } from '../../constants';
import { responsibleGamblingActions } from '../../store/actions';
import { STORE_PROPS } from '../../store/constants';
import { useResponsibleGamblingStore } from '../../store/store';

type UseLimitsReturn = [
  Partial<NewLimitData[]> | object, // limitData
  (data: NewLimitData) => Promise<void>, // saveLimit
  { isLoading: boolean }, // isLoading
  boolean // isLoaded
];

const { SET_LIMITS } = responsibleGamblingActions;

export const useLimits = (
  type: Extract<
    (typeof LIMIT_TYPES)[keyof typeof LIMIT_TYPES],
    'exclusionLimit' | 'timeLimit'
  >,
  defaultState: Partial<UserLimitPeriod[]> | object = {},
  successMessage: string = 'responsibleGambling.limits.saveSuccess'
): UseLimitsReturn => {
  const { successNotification, errorNotification } = useNotifications();
  const { isLoaded, isLoading, ...store } = useResponsibleGamblingStore(
    STORE_PROPS.LIMITS_DATA
  );
  const limitData = isEmpty(store[type]) ? defaultState : store[type];
  const { t } = useI18n();

  const saveLimit = useCallback(
    (data: NewLimitData) =>
      SET_LIMITS({
        data,
        type,
        successCallback: () => {
          successNotification(t(successMessage));
        },
        errorCallback: () => {
          errorNotification(t('responsibleGambling.limits.saveError'));
        }
      }),
    [type, successMessage, t, successNotification, errorNotification]
  );

  return [limitData, saveLimit, { isLoading }, isLoaded];
};

export default useLimits;
