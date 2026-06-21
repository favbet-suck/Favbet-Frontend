import { useCallback } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { passwordRecoveryByPhone } from '@namespace/user';
import { ERROR_CODES } from '../../steps/Single/constants';

export const useCheckPhoneExist = ({ formMethods, setShowExistingForm }) => {
  const { t } = useI18n();
  const { errorNotification } = useNotifications();

  const checkPhoneExist = useCallback(
    async (errorProps) => {
      const errorsArray = Array.isArray(errorProps)
        ? errorProps
        : errorProps?.errors || [];

      if (!Array.isArray(errorsArray)) {
        return false;
      }

      const hasDuplicate = errorsArray.some(
        ({ key, errorCode, firstReg } = {}) => {
          if ((key === 'phone' || key === 'phoneNumber') && firstReg) {
            return ERROR_CODES.DUPLICATE_PHONE.has(errorCode);
          }
          return false;
        }
      );

      if (!hasDuplicate) {
        return null;
      }

      const currentPhoneNumber = Number(formMethods.getValues('phone')?.number);

      if (currentPhoneNumber) {
        const [error, data] = await asyncAttempt(
          passwordRecoveryByPhone,
          currentPhoneNumber
        );

        if (data) {
          setShowExistingForm(true);
        } else if (error) {
          errorNotification(t('web.registration.phone.somethingwentwrong'));
        }
      }
      return null;
    },
    [formMethods, setShowExistingForm, errorNotification, t]
  );

  return { checkPhoneExist };
};
