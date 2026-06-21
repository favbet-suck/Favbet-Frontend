import { useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { EmailInputField, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { userActions } from '@namespace/user/src/store';
import {
  isDomainBlockedError,
  isEmailUsedError,
  saveEmail
} from '../../../../../api/saveEmail';
import { EmailSavingInputFieldControl } from '../../EmailSavingInputFieldControl';

import styles from '../../../index.module.css';

const { FETCH_USER_DATA } = userActions;

export const EmptyEmail = ({
  inputWrapClassName,
  buttonClassName,
  rules
}: {
  rules: object;
  inputWrapClassName?: string;
  buttonClassName?: string;
}) => {
  const { t } = useI18n();
  const { successNotification, errorNotification } = useNotifications();
  const { watch } = useFormContext();
  const currentEmail = watch('email');

  const handleEmailSaving = useCallback(async () => {
    const [saveEmailError, saveEmailResponse] = await asyncAttempt(
      saveEmail,
      currentEmail
    );

    if (saveEmailResponse?.status === 'success') {
      successNotification(t('web.personaloffice.profile.data.emailsaved'));

      FETCH_USER_DATA();
    } else if (saveEmailError?.errorCode) {
      if (isEmailUsedError(saveEmailError)) {
        errorNotification(t('web.personaloffice.profile.data.emailinuseerror'));
      } else if (isDomainBlockedError(saveEmailError)) {
        errorNotification(t('web.personaloffice.profile.data.ruemailerror'));
      } else {
        errorNotification(
          t('profile.data.verificationEmail.errorNotification')
        );
      }
    }
  }, [currentEmail, successNotification, t, errorNotification]);

  return (
    <EmailInputField
      label="personalOffice.profile.data.email"
      isClearErrorsOnChange={true}
      inputFieldControlProps={{
        onSave: handleEmailSaving,
        disableSave: !currentEmail
      }}
      InputFieldControl={EmailSavingInputFieldControl}
      name="email"
      placeholder="web.personaloffice.profile.data.emailplaceholder"
      rules={rules}
      validationTypes={[
        {
          type: FORM_VALIDATION_TYPES.EMAIL,
          parameters: ['register.error.emailValidation']
        }
      ]}
      classNames={{
        wrapperClassName: clsx([inputWrapClassName, styles.inputWrap]),
        buttonClassName
      }}
    />
  );
};
