import { useCallback } from 'react';
import { updateUser } from '../../api';

export const useUpdateUser = () =>
  useCallback(async (userData = {}) => {
    try {
      const response = await updateUser({
        first_name: userData.firstName,
        middle_name: userData.middleName,
        last_name: userData.lastName,
        title: userData.sex,
        country_id: userData.countryId,
        date_of_birth: userData.birthday,
        question: userData.secretQuestion,
        answer: userData.secretQuestionAnswer,
        statuses: userData.statuses,
        ...(userData.pepData || {})
      });

      if (response) {
        return {
          firstName: userData.firstName,
          middleName: userData.middleName,
          lastName: userData.lastName,
          sex: userData.sex,
          title: userData.sex,
          countryId: userData.countryId,
          birthday: userData.birthday,
          question: userData.secretQuestion
        };
      }

      throw new Error('accounting_error_134');
    } catch (errors) {
      if (Array.isArray(errors)) {
        const firstError = errors.find((e) => e.error);
        const errorCode = firstError?.errorCode;
        throw new Error(`accounting_error_${errorCode}`);
      }

      throw new Error(errors?.errorCode);
    }
  }, []);
