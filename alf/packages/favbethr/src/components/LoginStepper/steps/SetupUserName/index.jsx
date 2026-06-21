import { useCallback, useEffect, useState } from 'react';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useSetUpUserName } from '@namespace/user';
import {
  LOGIN_DATA_COMPONENTS_TYPE,
  loginDataComponentsMap
} from './constants';

import baseStyles from '../index.module.css';
import styles from './index.module.css';

const UserNameSetup = ({ onStepSuccess, onStepError }) => {
  const { t } = useI18n();
  const [errorMessage, setErrorMessage] = useState('');
  const { credentials, setCredentials, success, error } = useSetUpUserName(
    onStepSuccess,
    onStepError
  );
  const { username, password } = useStepperCtxStore('formData');

  useEffect(() => {
    if (success) {
      onStepSuccess(credentials);
    } else if (error) {
      setErrorMessage(error);
    }
  }, [success, error, credentials, setErrorMessage]);

  const submit = useCallback(
    ({ newLogin, newPassword }) => {
      setCredentials({
        login: username,
        newLogin,
        password: newPassword
      });
    },
    [setCredentials]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'newLogin',
      label: 'login.title',
      placeholder: 'login.input.newLoginPlaceholder',
      classNames: {
        inputClassName: baseStyles.inputClassName,
        labelClassName: baseStyles.labelClassName,
        wrapperClassName: baseStyles.wrapperClassName
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.USERNAME_ASYNC,
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [30]
        }
      ],
      autoComplete: 'off'
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'newPassword',
      label: 'login.input.password',
      placeholder: 'login.input.passwordPlaceholder',
      classNames: {
        inputClassName: baseStyles.inputClassName,
        labelClassName: baseStyles.labelClassName,
        wrapperClassName: baseStyles.wrapperClassName
      },
      rulesList: [],
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.COMPARE_VALIDATOR,
          parameters: [() => password, 'login.setUpUserName.comparePasswords']
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [30]
        }
      ],
      autoComplete: 'off',
      customError: errorMessage
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'login.btn.submit',
      classNames: {
        className: baseStyles.button
      }
    },
    {
      type: LOGIN_DATA_COMPONENTS_TYPE.FORGOT_PASSWORD,
      linkText: t('login.helpers.forgotPassword'),
      className: styles.forgotPassword
    }
  ];

  return (
    <div className={baseStyles.container}>
      <h1 className={baseStyles.title}>{t('login.userName.title')}</h1>
      <h3 className={baseStyles.subtitle}>{t('login.userName.subtitle')}</h3>
      <FormBuilder
        components={componentsList}
        formConfig={{
          defaultValues: {
            newLogin: '',
            newPassword: ''
          }
        }}
        componentsMap={loginDataComponentsMap}
        onSubmit={submit}
      />
    </div>
  );
};

export default UserNameSetup;
