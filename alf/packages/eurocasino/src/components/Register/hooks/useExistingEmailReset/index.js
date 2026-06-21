import { useCallback } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useLogin } from '@namespace/user';
import { confirmForgotPassword } from '../../api';
import { useRegisterSuccessRedirectLink } from '../useRegisterSuccessRedirectLink';

export const useExistingEmailReset = ({
  formMethods,
  setIsLoading,
  setShowExistingForm,
  clearForm,
  errorCodes
}) => {
  const { t } = useI18n();
  const { errorNotification } = useNotifications();
  const { login } = useLogin();
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();

  const handleSendChangePasswordLinkToExistingEmail = useCallback(async () => {
    const { password, existingEmailNote, email } = formMethods.getValues();
    logAction(LOG_ACTIONS.FORGOT_PASSWORD_EMAIL_TRY, {
      type: 'email'
    });

    if (!existingEmailNote || existingEmailNote.trim().length === 0) {
      formMethods.setError('existingEmailNote', {
        message: t('web.forgotpassword.phone.error.required')
      });
      return;
    }

    setIsLoading(true);

    await confirmForgotPassword({
      email,
      code: existingEmailNote,
      password
    })
      .then(() => {
        login({
          nextPage: successRegisterRedirectLink,
          username: email,
          password,
          type: 'email'
        });
        logAction(LOG_ACTIONS.SUCCESS_FORGOT_PASSWORD, {
          email,
          type: 'email'
        });
      })
      .catch((error) => {
        const errorCode = error?.errorCode;
        if (errorCode === errorCodes.EXISTING_PASSWORD) {
          login({
            nextPage: successRegisterRedirectLink,
            username: email,
            password,
            type: 'email'
          });
          logAction(LOG_ACTIONS.SUCCESS_FORGOT_PASSWORD, {
            email,
            type: 'email',
            oldPassword: true
          });
          return;
        }

        const translatedMessage = t(`accountingmessages.${errorCode}`);
        errorNotification(translatedMessage);

        logAction(LOG_ACTIONS.SUCCESS_FORGOT_PASSWORD_FAILED, {
          email,
          type: 'email',
          errorCode,
          errorMessage: error.errorMessage
        });

        if (errorCode !== errorCodes.WRONG_CODE) {
          clearForm();
          setShowExistingForm(false);
        }
      });

    setIsLoading(false);
  }, [
    formMethods,
    t,
    login,
    successRegisterRedirectLink,
    errorNotification,
    clearForm,
    setShowExistingForm,
    setIsLoading,
    errorCodes
  ]);

  return {
    handleSendChangePasswordLinkToExistingEmail
  };
};
