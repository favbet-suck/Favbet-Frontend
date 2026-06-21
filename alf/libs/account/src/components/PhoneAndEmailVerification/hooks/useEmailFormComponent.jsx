import { useCallback, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { useAccountStatuses, userActions } from '@namespace/user/src/store';
import { sendVerificationEmail } from '../../../api/emailConfirmation';
import {
  isDomainBlockedError,
  isEmailUsedError,
  saveEmail
} from '../../../api/saveEmail';
import { EmailSavingInputFieldControl } from '../components/EmailSavingInputFieldControl';

import styles from '../index.module.css';

const { FETCH_USER_DATA } = userActions;

const useEmailFormComponent = ({
  classNames = {},
  buttonProps,
  hintProps,
  email,
  isEmailSaved = true
}) => {
  const { t } = useI18n();
  const { successNotification, errorNotification } = useNotifications();
  const { pdsEmailVerificationApi = false, isEmailVerificationEnabled = true } =
    useOtherSettings();

  const { inputWrapClassName, buttonClassName } = classNames;

  const { isEmailVerified } = useAccountStatuses();

  const [isEmailVerificationSent, setIsEmailVerificationSent] = useState(false);

  const handleEmailVerification = useCallback(() => {
    sendVerificationEmail({ pdsEmailVerificationApi })
      .then(() => {
        successNotification(
          t('profile.data.verificationEmail.successNotification')
        );
        setIsEmailVerificationSent(true);
      })
      .catch(() =>
        errorNotification(t('profile.data.verificationEmail.errorNotification'))
      );
  }, [errorNotification, pdsEmailVerificationApi, successNotification, t]);

  const handleEmailSaving = useCallback(async () => {
    const [saveEmailError, saveEmailResponse] = await asyncAttempt(
      saveEmail,
      email
    );

    if (saveEmailResponse?.status === 'success') {
      successNotification(t('web.personaloffice.profile.data.emailsaved'));

      FETCH_USER_DATA();
    } else if (isEmailUsedError(saveEmailError)) {
      errorNotification(t('web.personaloffice.profile.data.emailinuseerror'));
    } else if (isDomainBlockedError(saveEmailError)) {
      errorNotification(t('web.personaloffice.profile.data.ruemailerror'));
    }
  }, [email, successNotification, t, errorNotification]);

  const {
    iconNameStateVerified = 'icons/general/state/success',
    iconNameStateNotVerified = 'icons/general/state/warning',
    iconColorStateNotVerified = 'state_warning',
    iconColorStateVerified = 'state_success',
    iconClassName = '',
    textColor = 'po_txt_color_3',
    hintClassName = ''
  } = hintProps;

  const emailVerificationHint = (
    <Box>
      <div className={clsx(styles.verificationIconContainer, iconClassName)}>
        <Icon
          name={
            isEmailVerified ? iconNameStateVerified : iconNameStateNotVerified
          }
          size="xs"
          color={
            isEmailVerified ? iconColorStateVerified : iconColorStateNotVerified
          }
        />
      </div>
      <AText size="s" color={textColor}>
        {t(
          `personalOffice.profile.data.${
            isEmailVerified ? 'emailVerified' : 'emailUnverified'
          }`
        )}
      </AText>
    </Box>
  );

  let emailVerificationField;

  if (isEmailSaved) {
    emailVerificationField = {
      type: FORM_COMPONENTS_TYPES.VERIFICATION_FIELD,
      name: 'email',
      label: 'personalOffice.profile.data.email',
      buttonText: 'personalOffice.profile.data.emailVerifyButton',
      hint: emailVerificationHint,
      onVerifyClick: handleEmailVerification,
      isDisplayVerificationButton:
        !isEmailVerified && isEmailVerificationEnabled,
      classNames: {
        wrapperClassName: clsx([inputWrapClassName, styles.inputWrap]),
        buttonClassName,
        hintClassName
      },
      buttonProps: {
        ...buttonProps,
        disabled: isEmailVerificationSent
      },
      disabled: true,
      'data-role': 'email-verification'
    };
  } else {
    emailVerificationField = {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      label: 'personalOffice.profile.data.email',
      isClearErrorsOnChange: true,
      inputFieldControlProps: {
        onSave: handleEmailSaving,
        disableSave: !email,
        actionType: buttonProps?.actionType
      },
      InputFieldControl: EmailSavingInputFieldControl,
      name: 'email',
      placeholder: 'web.personaloffice.profile.data.emailplaceholder',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.EMAIL,
          parameters: ['register.error.emailValidation']
        }
      ],
      classNames: {
        wrapperClassName: clsx([inputWrapClassName, styles.inputWrap]),
        buttonClassName
      }
    };
  }

  return { element: emailVerificationField };
};

export default useEmailFormComponent;
