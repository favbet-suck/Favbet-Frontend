import { useCallback } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import {
  passwordRecoveryCodeCheck,
  passwordRecoverySet,
  useLogin
} from '@namespace/user';
import { useRegisterSuccessRedirectLink } from '../useRegisterSuccessRedirectLink';

export const useExistingPhoneReset = ({
  formMethods,
  setIsLoading,
  setShowExistingForm,
  errorCodes
}) => {
  const { t } = useI18n();
  const { errorNotification } = useNotifications();
  const { push } = useHistory();
  const { login: loginRoute } = useGeneralRoutes();

  const onError = useCallback(
    (errorData) => {
      if (errorData) {
        setIsLoading(false);
        push(loginRoute);
      }
    },
    [setIsLoading, push, loginRoute]
  );

  const { login } = useLogin({
    onError
  });
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();

  const handleSendCodeToExistingPhone = useCallback(async () => {
    logAction(LOG_ACTIONS.FORGOT_PASSWORD_PHONE_TRY, {
      type: 'phone'
    });
    const { existingPhoneNote, phone, password } = formMethods.getValues();
    if (!existingPhoneNote || existingPhoneNote.trim().length === 0) {
      formMethods.setError('existingPhoneNote', {
        message: t('web.forgotpassword.phone.error.required')
      });
      return;
    }
    setIsLoading(true);

    const phoneNumber = Number(phone?.number);
    const smsCode = existingPhoneNote;

    const [verifyError, verifyResult] = await asyncAttempt(
      passwordRecoveryCodeCheck,
      { phone: phoneNumber, code: smsCode }
    );

    if (verifyError) {
      const errCode = verifyError?.errorCode;
      if (errCode === errorCodes.WRONG_CODE) {
        errorNotification(t('web.forgotpassword.phone.errorwrongcode'));
      } else if (errCode === errorCodes.BLOCKED) {
        errorNotification(t('web.forgotpassword.phone.blocktitle'));
      } else {
        setShowExistingForm(false);
        errorNotification(t('web.forgotpassword.phone.errorinternal'));
      }
      setIsLoading(false);
      return;
    }

    const permissionCode = verifyResult?.data?.permission_code;
    const [setPassError] = await asyncAttempt(passwordRecoverySet, {
      password,
      code: permissionCode
    });

    if (
      setPassError &&
      setPassError.errorCode !== errorCodes.EXISTING_PASSWORD
    ) {
      const setErrCode = setPassError?.errorCode;
      logAction(LOG_ACTIONS.FORGOT_PASSWORD_PHONE_FAILED, {
        phone: phone?.number,
        errorCode: setErrCode
      });
      setShowExistingForm(false);
      if (setErrCode === errorCodes.BLOCKED) {
        errorNotification(t('web.forgotpassword.phone.errorwrongcode'));
      } else {
        errorNotification(t('web.forgotpassword.phone.errorinternal'));
      }
      setIsLoading(false);
      return;
    }

    login({
      nextPage: successRegisterRedirectLink,
      username: phone?.number,
      password,
      type: 'phone'
    });

    logAction(LOG_ACTIONS.SUCCESS_FORGOT_PASSWORD, {
      phone: phone?.number,
      type: 'phone'
    });

    setIsLoading(false);
  }, [
    errorNotification,
    formMethods,
    login,
    setIsLoading,
    t,
    successRegisterRedirectLink,
    errorCodes,
    setShowExistingForm,
    loginRoute,
    push
  ]);

  return {
    handleSendCodeToExistingPhone
  };
};
