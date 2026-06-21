import { useCallback, useMemo, useRef } from 'react';
import { Box } from '@alf/uikit';
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import RegisterAccordion from '@namespace/auth/src/components/Register/components/RegisterAccordion';
import { useGeneralRoutes } from '@namespace/cms';
import { usePhoneCode, useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { passwordRulesList } from '../../../../constants/forms';

import styles from './index.module.css';

const Welcome = ({
  onStepSuccess,
  classNames = {},
  buttonValue,
  isShowNeedHelp,
  defaultCountryCode = '',
  phoneCodes,
  ...props
}) => {
  const phoneValidationCache = useRef({});
  const defaultPhoneCode = usePhoneCode(defaultCountryCode);

  const {
    email = '',
    password = '',
    phoneNumber = { isoCode: defaultCountryCode, number: defaultPhoneCode }
  } = useStepperCtxStore('formData');
  const errorFields = useStepperCtxStore('errorFields');

  const { login } = useGeneralRoutes();

  const defaultValues = { email, password, phoneNumber };

  const submit = useCallback(
    (fields) =>
      onStepSuccess({
        ...fields,
        password: fields.password
      }),
    [onStepSuccess]
  );

  const componentsList = useMemo(
    () => [
      {
        type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
        name: 'email',
        'data-role': 'email',
        placeholder: 'register.steps.welcome.emailPlaceholder',
        size: 'm'
      },
      {
        type: FORM_COMPONENTS_TYPES.REG_PHONE,
        name: 'phoneNumber',
        size: 'm',
        'data-role': 'reg-phone'
      },
      {
        type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
        name: 'password',
        'data-role': 'password',
        placeholder: 'register.steps.welcome.passwordPlaceholder',
        size: 'm',
        withStandardRules: true,
        isClearErrorsOnChange: true
      },
      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        name: 'submit',
        value: buttonValue || 'register.steps.continue',
        dataGmt: 'Registration-step-welcome',
        size: 'xl',
        enableIsValid: true,
        secondaryElement: (
          <Box direction="column" key="secondary-element">
            <HaveAnAccount
              to={`${login}?from=registration-page`}
              text="register.steps.welcome.haveAnAccount"
              linkText="register.steps.welcome.login"
              linkBreed="B"
              linkColor="accent_color_5"
              classNames={{
                haveAnAccountClassName: styles.haveAnAccount
              }}
            />
            <Box direction="column" margin="m 0 0 0">
              <RegisterAccordion
                title="shortReg.whyRegister"
                content="shortReg.whyRegisterAnswer"
              />
              <RegisterAccordion
                title="shortReg.dataProtection"
                content="shortReg.dataProtectionAnswer"
              />
            </Box>
          </Box>
        )
      }
    ],
    [buttonValue, phoneCodes]
  );

  if (isShowNeedHelp) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.NEED_HELP,
      needHelpText: 'web.register.needhelp.link',
      'data-role': 'register-need-help',
      wrapperClassName: styles.helpHint
    });
  }

  const extendedComponentsList = useMemo(
    () => ({
      email: {
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          FORM_VALIDATION_TYPES.EMAIL_ASYNC
        ]
      },
      phoneNumber: {
        maskChar: '_',
        validationTypes: [
          {
            type: FORM_VALIDATION_TYPES.PHONE_COMPLEX,
            parameters: [
              { countries: phoneCodes || [] },
              { minLength: 8, maxLength: 15, required: true }
            ]
          },
          {
            type: FORM_VALIDATION_TYPES.PHONE_WITH_CODE,
            parameters: [
              (value) => ({
                ...value,
                number: value.number.replace(value.code, '')
              }),
              {
                cache: phoneValidationCache.current,
                generateCacheKey: ({ number = '' }) => number
              }
            ]
          }
        ]
      },
      password: {
        rulesList: passwordRulesList,
        classNames: {
          rulesListWrapper: styles.rulesWrapper
        },
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          { type: FORM_VALIDATION_TYPES.PASSWORD_ASYNC, parameters: [email] }
        ]
      }
    }),
    [email]
  );

  const modifiedComponentsList = useMemo(
    () =>
      componentsList.map((item) => ({
        ...item,
        ...extendedComponentsList[item.name],
        customError: errorFields?.find((el) => el.key === item.name)
          ? `register.error.${errorFields.find((el) => el.key === item.name).errorCode}`
          : ''
      })),
    [componentsList, extendedComponentsList, errorFields]
  );

  const { formClassName = '' } = classNames;
  return (
    <>
      <FormBuilder
        wrapperClassName={formClassName}
        components={modifiedComponentsList}
        formConfig={{ defaultValues }}
        onSubmit={submit}
        formProps={{
          defaultCountryCode,
          isShowPhoneMask: true,
          ...props
        }}
      />
    </>
  );
};

export default Welcome;
