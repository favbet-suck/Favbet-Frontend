import { useCallback } from 'react';
import {
  LOGIN_STEPS_TYPES,
  loginStepsMap as coreLoginStepsMap
} from '@namespace/auth';
import { useI18n } from '@namespace/i18n';
import { LOGIN_ERRORS } from '../../../../constants/login';

const CoreWelcome = coreLoginStepsMap[LOGIN_STEPS_TYPES.WELCOME];

const Welcome = (props = {}) => {
  const { t } = useI18n();
  const {
    showForgotPassword = false,
    showRegister = false,
    snippetId = '',
    onStepSuccess = () => {},
    classNames = {}
  } = props;

  const handleError = useCallback(
    (error, attributes) => {
      if (attributes?.password && error === LOGIN_ERRORS.SETUP_USERNAME) {
        onStepSuccess(attributes);
        return false;
      }

      return true;
    },
    [onStepSuccess]
  );

  return (
    <CoreWelcome
      onExternalError={handleError}
      usernameType="text"
      snippetId={snippetId}
      textFields={{
        usernameErrorMessage: t('login.unfilledUsername'),
        passwordErrorMessage: t('login.unfilledPassword')
      }}
      showSections={{
        showForgotPasswordSection: showForgotPassword,
        showRegisterSection: showRegister
      }}
      classNames={classNames}
    />
  );
};

export default Welcome;
