import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useStepperCtxStore } from '@namespace/common';
import { useSearchParams } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { sendChangePasswordLink } from '../../api';
import CancelButton from '../CancelButton';
import EnterEmail from '../EnterEmail';

import styles from './index.module.css';

const SendCodeToEmail = ({
  onStepSuccess,
  onStepError,
  onGoFirst,
  classNames = {},
  enterMailStyle = {},
  recoveryInputSize,
  noLabel,
  submitButtonSize,
  allowClean,
  initialValue = '',
  validationTypes = [],
  isClearErrorsOnChange = false,
  ...rest
}) => {
  const { value: emailFromParams = initialValue } = useSearchParams();
  const { formData, errorCode } = useStepperCtxStore(['formData', 'errorCode']);
  const email = formData?.email ?? emailFromParams;
  const { PasswordRecoveryCancelButton = CancelButton } = useThemeComponents();

  const {
    cancelButtonClassNames = '',
    wrapperClassName,
    submitButtonClassName = ''
  } = classNames;

  const handleSubmit = ({ email: userEmail, captcha }) => {
    sendChangePasswordLink({
      email: userEmail,
      cap: captcha
    })
      .then(({ response }) => onStepSuccess({ ...response, email: userEmail }))
      .catch(({ errorCode: stepErrorCode }) =>
        onStepError({ errorCode: stepErrorCode })
      );
  };

  return (
    <Box direction="column" className={`${styles.step} ${wrapperClassName}`}>
      <EnterEmail
        enterMailStyle={enterMailStyle}
        email={email}
        withCaptcha={true}
        onSuccess={(data) => handleSubmit(data)}
        errorCode={errorCode}
        recoveryInputSize={recoveryInputSize}
        noLabel={noLabel}
        submitButtonSize={submitButtonSize}
        submitButtonClassName={submitButtonClassName}
        allowClean={allowClean}
        classNames={classNames}
        validationTypes={validationTypes}
        isClearErrorsOnChange={isClearErrorsOnChange}
        {...rest}
      />
      <PasswordRecoveryCancelButton
        className={clsx([styles.backButton, cancelButtonClassNames])}
        onCancel={onGoFirst}
        {...rest}
      />
    </Box>
  );
};

export default SendCodeToEmail;
