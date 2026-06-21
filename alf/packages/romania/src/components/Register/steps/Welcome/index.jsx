import { useCallback } from 'react';
import { LicenseSection } from '@namespace/auth';
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { HTMLSnippet } from '@namespace/snippets';

import styles from './index.module.css';

const Welcome = ({ onStepSuccess, snippetId, classNames = {} }) => {
  const { formClassName = '', snippetClassName = '' } = classNames;
  const { login } = useGeneralRoutes();
  const { email = '', password = '' } = useStepperCtxStore('formData');

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.EMAIL_ASYNC
      ],
      size: 'm',
      classNames: { wrapperClassName: styles.emailField },
      isClearErrorsOnChange: true,
      'data-role': 'email'
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'new-password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      withStandardRules: true,
      isOnChangeValidation: true,
      size: 'm',
      classNames: { rulesListWrapper: styles.rulesList },
      'data-role': 'password'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'register.steps.welcome.button',
      dataGmt: 'Registration-step-welcome',
      size: 'xl'
    }
  ];

  const submit = useCallback(
    (fields) => onStepSuccess({ ...fields, password: fields['new-password'] }),
    [onStepSuccess]
  );

  return (
    <>
      {Boolean(snippetId) && (
        <HTMLSnippet
          className={`${styles.snippet} ${snippetClassName}`}
          snippetId={snippetId}
        />
      )}
      <FormBuilder
        wrapperClassName={formClassName}
        components={componentsList}
        formConfig={{
          defaultValues: {
            email,
            'new-password': password
          }
        }}
        onSubmit={submit}
      >
        <HaveAnAccount
          to={`${login}?from=registration-page`}
          text="register.steps.welcome.haveAnAccount"
          linkText="register.steps.welcome.login"
        />

        <LicenseSection />
      </FormBuilder>
    </>
  );
};

export default Welcome;
