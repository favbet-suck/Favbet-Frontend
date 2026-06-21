import {
  LOG_ACTIONS,
  logAction,
  SOCIAL_AUTH,
  useLogAmplitude
} from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { FORM_ERRORS_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  DEFAULT_NOTIFICATION_TYPES,
  useNotifications
} from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { authViaSocialTypes } from '@namespace/user';
import { setGoogleAuthFormErrors } from '../../../../../../../utils/setGoogleAuthFormErrors';
import { REGISTER_COMPONENTS_TYPES } from '../../../../../constants';
import { useAfterLoginPage } from '../../../hooks/useAfterLoginPage';
import {
  ErrorHandler,
  GetGoogleAuthComponentArgs,
  GetGoogleAuthComponentReturn,
  GoogleAuthData
} from './types';

const isUserNotFoundError = (error: authViaSocialTypes.Response) =>
  error.errorCode === 'pds_1024';

export const useGetGoogleAuthComponent = ({
  formMethods,
  login,
  isRegistration = false,
  onSuccess,
  onSuccessError,
  onError,
  loginParams = {}
}: GetGoogleAuthComponentArgs): GetGoogleAuthComponentReturn => {
  const afterLoginPage = useAfterLoginPage();
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();
  const { push } = useHistory();
  const generalRoutes = useGeneralRoutes();
  const { customNotification } = useNotifications();

  const handleAuthViaSocialValidation = async (): Promise<boolean> => {
    formMethods.clearErrors();

    const isValidForm = await formMethods.trigger([
      'confirmAge21',
      'confirmRulesAgreements',
      'receiveNotifications',
      'confirmProcessingPersonalData'
    ]);

    if (!isValidForm) {
      formMethods.setFormErrors({
        errors: [
          {
            key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
            error: true,
            message: t('web.login.socialmedia.termserror')
          }
        ],
        setError: formMethods.setError
      });
    }

    return isValidForm;
  };

  const handleAuthViaSocialError: ErrorHandler = (error) => {
    if (isRegistration) {
      onError?.([error]);
      return;
    }

    if (isUserNotFoundError(error)) {
      push(generalRoutes.register);

      customNotification({
        notificationProps: {
          message: t('web.login.socialmedia.noaccount')
        },
        notificationType: DEFAULT_NOTIFICATION_TYPES.ERROR,
        timeout: 3000
      });

      return;
    }

    setGoogleAuthFormErrors({
      data: error.data,
      setFormErrors: formMethods.setFormErrors,
      setError: formMethods.setError,
      t
    });

    const { errorCode } = error;

    logAction(LOG_ACTIONS.LOGIN_FAILED, { errorCode });
  };

  const handleAuthViaSocialSuccess = async (
    data: GoogleAuthData
  ): Promise<void> => {
    const { newReg } = data || {};
    const submitAmplitudeActionName = newReg
      ? LOG_ACTIONS.REGISTRATION_SOCIAL_SUBMIT
      : LOG_ACTIONS.LOGIN_SOCIAL_SUBMIT;

    logAmplitude({
      actionName: submitAmplitudeActionName,
      attributes: {
        mediaName: SOCIAL_AUTH.GOOGLE_MEDIA_NAME
      }
    });

    const shouldSkipLogin = isRegistration ? newReg : false;

    if (shouldSkipLogin) {
      onSuccess?.(data);
      return;
    }

    try {
      const shouldGetPageAfterRegistration =
        isRegistration && !newReg ? false : Boolean(newReg);

      const nextPage = afterLoginPage.get({
        isRegistration: shouldGetPageAfterRegistration
      });

      login({
        nextPage,
        withAutoLogin: false,
        withAmplitudeAnalytics: true,
        ...loginParams
      });

      onSuccess?.(data);
    } catch (error) {
      if (isRegistration) {
        onSuccessError?.(error);
        return;
      }

      logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });

      onSuccessError?.();
    }
  };

  return {
    isRegistration,
    type: REGISTER_COMPONENTS_TYPES.AUTH_VIA_SOCIAL,
    'data-role': 'register-via-google',
    onSuccess: handleAuthViaSocialSuccess,
    onValidate: handleAuthViaSocialValidation,
    onError: handleAuthViaSocialError
  };
};
