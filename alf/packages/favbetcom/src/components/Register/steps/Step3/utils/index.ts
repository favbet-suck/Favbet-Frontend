import { defaults, isUndefined, omitBy } from 'lodash-es';
import getAccountingError from '@alf/validators/src/core/getAccountingError';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import { shortRegisterRestData } from '@namespace/auth';
import { setFormErrors } from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { saveUser } from '@namespace/user';
import { SaveUserParams } from '@namespace/user/src/api/saveUser/types';

export const handleSubmitFactory =
  ({
    formData,
    language,
    isEnableWelcomePack,
    welcomePacks,
    createUser,
    login,
    registerSuccess,
    locationFrom,
    postConversionType,
    setError,
    onGoToStep
  }: {
    formData: object;
    language: string;
    isEnableWelcomePack: boolean;
    welcomePacks: { welcomePackId: string }[];
    createUser: typeof saveUser;
    login: (payload: unknown) => void;
    registerSuccess: string;
    locationFrom: string;
    postConversionType: string;
    setError: () => unknown;
    onGoToStep: (fields: unknown, step: number, error: unknown) => void;
  }) =>
  async (fields: Partial<SaveUserParams>) => {
    const input = {
      ...formData,
      ...fields,
      language,
      clubUser: 1,
      welcomePackId:
        isEnableWelcomePack && welcomePacks.length
          ? fields.welcomePackId
          : undefined
    };
    const validInput = omitBy(
      defaults(input, shortRegisterRestData),
      isUndefined
    );
    const [errors, data] = await asyncAttempt(
      createUser,
      validInput as SaveUserParams
    );

    if (errors) {
      const [error] =
        (errors as unknown as {
          key: string;
          message: string;
          errorCode: string;
        }[]) ?? [];

      logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error: errors });
      const phone = 'phone';

      if (['phoneNumber', 'phone'].includes(error.key)) {
        Object.assign(error, {
          key: phone,
          message: error.message || getAccountingError(error.errorCode)
        });
        onGoToStep(fields, 2, errors);
      }

      setFormErrors({
        errors,
        setError,
        inputsFieldsMap: { phoneNumber: phone }
      });
      return errors;
    }

    login({
      username: fields.email,
      password: fields.password,
      nextPage: registerSuccess,
      withAutoLogin: false
    });
    logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
      country: validInput.country,
      promoCode: fields.promo || 'no code',
      userId: data.userInfo.id,
      location: locationFrom || '',
      language
    });
    logPostConversionTracking(
      LOG_ACTIONS.POST_REGISTRATION,
      postConversionType
    );
    return data;
  };
