import { useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { VerificationField } from '@namespace/forms';
import { asyncAttempt, AsyncError } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { sendVerificationEmail } from '../../../../../api/emailConfirmation';
import { ERROR_TRANSLATIONS } from '../../../../../api/emailVerification/constants';
import { updateEmail } from '../../../../../api/updateEmail';

import styles from '../../../index.module.css';

type CustomError = AsyncError & {
  errorCode: keyof typeof ERROR_TRANSLATIONS;
};

export const NotVerifiedEmail = ({
  hintProps,
  classNames,
  buttonProps,
  email,
  rules
}: {
  rules?: object;
  email: string;
  buttonProps: object;
  classNames: {
    inputWrapClassName?: string;
    buttonClassName?: string;
  };
  hintProps: {
    iconClassName: string;
    iconNameStateNotVerified: string;
    iconColorStateNotVerified: string;
    textColor: string;
    hintClassName: string;
  };
}) => {
  const { t } = useI18n();
  const { successNotification, errorNotification } = useNotifications();
  const { pdsEmailVerificationApi = false } = useOtherSettings();
  const {
    watch,
    formState: { errors }
  } = useFormContext();
  const currentValue = watch('email');
  const hasError = !isEmpty(errors.email);

  const handleEmailVerification = useCallback(async () => {
    const isEmailChanged = currentValue !== email;

    if (isEmailChanged) {
      const [error] = await asyncAttempt<CustomError, unknown, [string]>(
        updateEmail.request,
        currentValue
      );

      if (error) {
        const errorKey =
          ERROR_TRANSLATIONS[error.errorCode] ||
          'profile.data.verificationEmail.errorNotification';
        const errorMessage = t(errorKey);

        errorNotification(errorMessage);
      } else {
        successNotification(
          t('web.personaloffice.update.email.link.sent', [currentValue])
        );
      }
    } else {
      const [error] = await asyncAttempt(sendVerificationEmail, {
        pdsEmailVerificationApi
      });

      if (error) {
        errorNotification(
          t('profile.data.verificationEmail.errorNotification')
        );
      } else {
        successNotification(
          t('profile.data.verificationEmail.successNotification')
        );
      }
    }
  }, [
    errorNotification,
    pdsEmailVerificationApi,
    successNotification,
    t,
    currentValue,
    email
  ]);

  const emailVerificationHint = (
    <Box>
      <div
        className={clsx(
          styles.verificationIconContainer,
          hintProps.iconClassName
        )}
      >
        <Icon
          size="xs"
          name={hintProps.iconNameStateNotVerified}
          color={hintProps.iconColorStateNotVerified}
        />
      </div>
      <AText size="s" color={hintProps.textColor}>
        {t(`personalOffice.profile.data.emailUnverified`)}
      </AText>
    </Box>
  );

  return (
    <VerificationField
      name="email"
      label="personalOffice.profile.data.email"
      buttonText="personalOffice.profile.data.emailVerifyButton"
      data-role="email-verification"
      hint={emailVerificationHint}
      isDisplayVerificationButton={true}
      isClearErrorsOnChange={true}
      onVerifyClick={handleEmailVerification}
      classNames={{
        wrapperClassName: clsx([
          classNames.inputWrapClassName,
          styles.inputWrap
        ]),
        buttonClassName: classNames.buttonClassName,
        hintClassName: hintProps.hintClassName
      }}
      rules={rules}
      buttonProps={{
        ...buttonProps,
        disabled: hasError
      }}
    />
  );
};
