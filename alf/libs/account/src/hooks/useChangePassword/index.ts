import { useCallback, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { changeUserPassword } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';

type ChangePasswordFields = {
  currentPassword: string;
  newPassword: string;
  repeatNewPassword: string;
};

type ChangePasswordMethods = {
  reset?: () => void;
  setValue?: (field: keyof ChangePasswordFields, value: string) => void;
  setError?: (
    field: keyof ChangePasswordFields,
    type: string,
    message?: string
  ) => void;
};

type ChangePasswordError = {
  errorCode: string;
};

const PDS_PREFIX = 'pds_';

export const useChangePassword = () => {
  const { t } = useI18n();
  const [isFetching, setIsFetching] = useState(false);
  const userId = useUserStore('id');
  const { errorNotification, successNotification } = useNotifications();

  const savePassword = useCallback(
    async (
      fields: ChangePasswordFields,
      methods: ChangePasswordMethods = {}
    ) => {
      const { currentPassword, newPassword, repeatNewPassword } = fields;
      const {
        reset = () => {},
        setValue = () => {},
        setError = () => {}
      } = methods;

      setIsFetching(true);

      await changeUserPassword({
        id: userId,
        oldPassword: currentPassword,
        newPassword,
        confirmPassword: repeatNewPassword
      })
        .then(() => {
          successNotification(
            t('personalOffice.profile.changePassword.successMessage')
          );
          reset();
        })
        .catch(({ errorCode }: ChangePasswordError) => {
          const code = errorCode.replace(PDS_PREFIX, '');

          errorNotification(t(`web.profile.changepassword.error.${code}`));
          setValue('currentPassword', '');
          setError(
            'currentPassword',
            'required',
            'validators.requiredValidator'
          );
        })
        .finally(() => setIsFetching(false));
    },
    [t, userId]
  );

  return {
    isFetching,
    savePassword
  };
};
