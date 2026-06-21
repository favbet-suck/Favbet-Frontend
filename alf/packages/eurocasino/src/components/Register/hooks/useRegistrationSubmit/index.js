import { useCallback } from 'react';
import { defaults, isUndefined, omitBy } from 'lodash-es';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import { RECAPTCHA_PLACE, useReCaptcha } from '@namespace/auth';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
import { useGeneralRoutes } from '@namespace/cms';
import { setFormErrors } from '@namespace/forms';
import { asyncAttempt, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useHistory } from '@namespace/router';
import { useLogin, useSaveUser } from '@namespace/user';
import {
  EMAIL_DUPLICATION_ERROR_CODE,
  PHONE_DUPLICATION_ERROR_CODE
} from '../../steps/Single/constants';
import { REGISTRATION_TYPES } from '../../steps/Single/useRegistrationType';
import {
  shouldRedirectToEmailUpdate,
  shouldRedirectToPasswordRecovery
} from '../../steps/Single/utils';

const checkDuplicationError = (errors = []) => {
  const error = errors.find(
    (i) =>
      (i.key === 'email' && i.errorCode === EMAIL_DUPLICATION_ERROR_CODE) ||
      ((i.key === 'phoneNumber' || i.key === 'phone') &&
        i.errorCode === PHONE_DUPLICATION_ERROR_CODE)
  );

  if (!error) {
    return {
      isDuplicate: false,
      shouldRedirect: false,
      shouldResetForm: false
    };
  }

  return {
    isDuplicate: true,
    shouldRedirect: error.firstReg === false,
    shouldResetForm: error.firstReg === true && error.key === 'email',
    key: error.key,
    value: error.value
  };
};

export const useRegistrationSubmit = ({
  formMethods,
  language,
  defaultCountryCode,
  defaultCurrency,
  registrationType,
  isPhoneRegistrationEnabled,
  locationFrom,
  postConversionType,
  successRegisterRedirectLink,
  isPasswordRecoveryFlowDuringRegistration,
  checkPhoneExist,
  resetEmailPasswordFieldsHandler
}) => {
  const { push } = useHistory();
  const { login } = useLogin();
  const saveUser = useSaveUser();
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);
  const { registerEmailUpdate, forgotPassword } = useGeneralRoutes();
  const { setError } = formMethods;
  const userAccounts = JSON.parse(
    localStorage.getItem(LOCAL_STORAGE_KEYS.USER_ACCOUNTS) || '[]'
  );

  const forgotPasswordRedirect = (error) => {
    if (error) {
      if (shouldRedirectToEmailUpdate(error)) {
        push(`${forgotPassword}?tab=0&value=${error[0].value}`);
        return;
      }

      if (shouldRedirectToPasswordRecovery(error)) {
        push(`${forgotPassword}?tab=1&value=${error[0].value}`);
      }
    }
  };

  const submit = useCallback(
    async (fields) => {
      const reCaptchaData = await loadCaptchaToken();

      const confirmAge = fields.confirmAge21;
      const input = {
        language,
        reCaptchaData,
        ...(isPhoneRegistrationEnabled &&
        registrationType === REGISTRATION_TYPES.phone
          ? { phone: fields.phone }
          : { email: fields.email }),
        confirmAge,
        password: fields.password,
        promo: fields.promo,
        receiveNotifications: fields.receiveNotifications,
        secretQuestion: fields.secretQuestion,
        secretQuestionAnswer:
          isPhoneRegistrationEnabled &&
          registrationType === REGISTRATION_TYPES.phone
            ? fields.phone?.number || '-'
            : '-',
        country: defaultCountryCode,
        currency: defaultCurrency
      };

      const validInput = omitBy(
        defaults(input, shortRegisterRestData),
        isUndefined
      );
      const [error, data] = await asyncAttempt(saveUser, validInput);

      if (error && isPasswordRecoveryFlowDuringRegistration) {
        if (registrationType === REGISTRATION_TYPES.phone) {
          await checkPhoneExist(error);
        }

        if (error[0]?.key === 'phoneNumber') {
          Object.assign(error[0], { key: 'phone' });
        }

        const duplicationCheck = checkDuplicationError(error);

        if (duplicationCheck.isDuplicate) {
          if (duplicationCheck.shouldResetForm) {
            resetEmailPasswordFieldsHandler?.();
            return;
          }
          if (duplicationCheck.shouldRedirect) {
            forgotPasswordRedirect(error);
            return;
          }
        }

        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });

        setFormErrors({
          errors: error,
          setError
        });
        return;
      }

      if (error) {
        forgotPasswordRedirect(error);

        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
        setFormErrors({
          errors: error,
          setError,
          ...(isPhoneRegistrationEnabled &&
            registrationType === REGISTRATION_TYPES.phone && {
              inputsFieldsMap: { phoneNumber: 'phone' }
            })
        });

        return;
      }

      const { userInfo = {} } = data;

      login({
        type:
          isPhoneRegistrationEnabled &&
          registrationType === REGISTRATION_TYPES.phone
            ? 'phone'
            : 'email',
        username:
          isPhoneRegistrationEnabled &&
          registrationType === REGISTRATION_TYPES.phone
            ? fields.phone?.number
            : fields.email,
        password: fields.password,
        nextPage: successRegisterRedirectLink,
        withAutoLogin: false
      });

      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        country: fields.country || defaultCountryCode,
        promoCode: fields.promo || 'no code',
        location: locationFrom || '',
        userId: userInfo.id,
        language
      });
      logPostConversionTracking(
        LOG_ACTIONS.POST_REGISTRATION,
        postConversionType
      );
      const account =
        isPhoneRegistrationEnabled &&
        registrationType === REGISTRATION_TYPES.phone
          ? fields.phone?.number
          : fields.email;
      if (userAccounts?.length >= 1) {
        logAction(LOG_ACTIONS.REGISTRATION_MULTI_ACCOUNT, {
          newAccount: account,
          previousAccounts: JSON.stringify(userAccounts)
        });
      }
      userAccounts?.push(account);
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.USER_ACCOUNTS,
        JSON.stringify(userAccounts)
      );
    },
    [
      saveUser,
      language,
      setError,
      login,
      defaultCountryCode,
      loadCaptchaToken,
      registrationType,
      locationFrom,
      postConversionType,
      successRegisterRedirectLink,
      defaultCurrency,
      push,
      registerEmailUpdate,
      forgotPassword,
      isPhoneRegistrationEnabled,
      checkPhoneExist,
      isPasswordRecoveryFlowDuringRegistration,
      resetEmailPasswordFieldsHandler
    ]
  );

  return { submit };
};
