import { useCallback, useState } from 'react';
import { updateEmail } from '@namespace/account';
import { EmailInputField } from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { userActions } from '@namespace/user/src/store';
import { EmailSavingInputFieldControl } from './EmailSavingInputFieldControl';

const { FETCH_USER_DATA } = userActions;

export const NewEmail = ({
  email,
  rules
}: {
  email: string;
  rules: object;
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { t } = useI18n();
  const { successNotification, errorNotification } = useNotifications();

  const handleEmailSaving = useCallback(async () => {
    const [error, response] = await asyncAttempt(updateEmail.request, email);

    if (response?.status === 'success') {
      setIsSubmitted(true);
      successNotification(
        t('web.personaloffice.update.email.link.sent', [email])
      );

      FETCH_USER_DATA();
    } else if (error?.errorCode) {
      if (updateEmail.isDuplicateError(error)) {
        errorNotification(t('web.personaloffice.profile.data.emailinuseerror'));
      } else if (updateEmail.isDomainBlockedError(error)) {
        errorNotification(t('web.personaloffice.profile.data.ruemailerror'));
      } else if (updateEmail.isVerifyLockedError(error)) {
        errorNotification(
          t('web.personaloffice.profile.updateemail.verification.locked')
        );
      } else {
        errorNotification(
          t('profile.data.verificationEmail.errorNotification')
        );
      }
    }
  }, [email, successNotification, t, errorNotification]);

  return (
    <EmailInputField
      label="web.personaloffice.profile.updateemail.emailnew"
      isClearErrorsOnChange={true}
      inputFieldControlProps={{
        onSave: handleEmailSaving,
        disableSave: !email || isSubmitted
      }}
      InputFieldControl={EmailSavingInputFieldControl}
      name="email"
      placeholder="web.personaloffice.profile.data.emailplaceholder"
      rules={rules}
    />
  );
};
