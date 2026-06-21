import clsx from 'clsx';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const EnterEmail = ({
  onSuccess = () => {},
  email = '',
  withCaptcha = false,
  errorCode = '',
  submitButtonSize = 'xl',
  recoveryInputSize = 'm',
  noLabel = false,
  enterMailStyle = {},
  submitButtonClassName = '',
  allowClean = true,
  classNames = {},
  validationTypes = [],
  isClearErrorsOnChange = false,
  variant,
  iconCaptcha = null,
  iconEmail = null
}) => {
  const { t } = useI18n();
  const defaultValues = {
    email,
    captcha: ''
  };
  const dynamicValues = { email };

  const { inputLabelClassName = '' } = classNames;

  const {
    captchaClassName = '',
    labelClassName = '',
    infoMessageWrapperClassName = ''
  } = enterMailStyle;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      label: noLabel ? '' : 'passwordRecovery.email.label',
      iconLeft: iconEmail,
      variant,
      placeholder: 'passwordRecovery.email.placeholder',
      allowClean,
      classNames: {
        labelClassName: inputLabelClassName
      },
      isClearErrorsOnChange,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED, ...validationTypes],
      size: recoveryInputSize
    }
  ];

  if (withCaptcha) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.CAPTCHA_FIELD,
      name: 'captcha',
      label: noLabel ? '' : 'passwordRecovery.captcha.label',
      iconLeft: iconCaptcha,
      variant,
      classNames: {
        labelClassName: clsx([styles.captchaLabel, labelClassName]),
        captchaClassName: clsx([styles.captcha, captchaClassName])
      },
      placeholder: 'passwordRecovery.captcha.placeholder',
      allowClean,
      autoComplete: 'off',
      errorCode,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: recoveryInputSize
    });
  }

  if (errorCode) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
      icon: 'error',
      label: t(`accountingMessages.${errorCode}`),
      classNames: {
        wrapperClassName: clsx([styles.errorWrap, infoMessageWrapperClassName]),
        labelClassName: styles.error
      }
    });
  }

  componentsList.push({
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    value: 'passwordRecovery.continueButton',
    size: submitButtonSize,
    classNames: {
      className: clsx([styles.submitButton, submitButtonClassName])
    }
  });

  const onSubmit = (props) => {
    setLocalStorageValue(
      LOCAL_STORAGE_KEYS.EMAIL_FROM_PASSWORD_RECOVERY,
      props.email
    );
    return onSuccess(props);
  };
  return (
    <FormBuilder
      components={componentsList}
      formConfig={{ defaultValues }}
      formProps={{ dynamicValues }}
      onSubmit={onSubmit}
    />
  );
};

export default EnterEmail;
