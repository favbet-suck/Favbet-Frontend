import { AUTH_VIA_SOCIAL_AUTH_TYPES } from '@namespace/auth';
import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { CheckboxLabel } from '../../../../common/CheckboxLabel';
import { REGISTER_COMPONENTS_TYPES } from '../../constants';
import { REGISTRATION_TYPES } from './useRegistrationType';
import { makePhoneValidatorCacheKey, numberWithoutCode } from './utils';

export const buildEmailOnlyComponents = ({
  domains,
  isEnabled,
  styles,
  withoutEmailValidation = false,
  inputSize = 's',
  inputType = 'email'
}) => [
  {
    type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
    name: 'email',
    inputType,
    placeholder: 'register.steps.welcome.emailPlaceholder',
    ...(!withoutEmailValidation && {
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.EMAIL,
          parameters: ['register.error.emailValidation']
        }
      ]
    }),
    'data-role': 'register-email-input',
    size: inputSize,
    domains,
    isDomainValidationEnabled: isEnabled,
    classNames: {
      misspellHintClassName: styles.misspellHintClassName
    }
  }
];

export const buildPhoneToggleComponents = ({
  registrationType,
  phoneValidationCache,
  defaultPhoneCode,
  supportedPhoneCodes,
  dynamicPhoneValues,
  styles,
  domains,
  isEnabled,
  withoutPhoneValidation = false,
  withoutEmailValidation = false,
  inputSize = 's',
  emailInputType = 'email'
}) => [
  registrationType === REGISTRATION_TYPES.phone
    ? {
        type: FORM_COMPONENTS_TYPES.REG_PHONE,
        name: 'phone',
        'data-role': 'reg-page-phone-field',
        size: inputSize,
        inputSize,
        ...(!withoutPhoneValidation && {
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.PHONE_WITH_CODE,
              parameters: [
                (v) => ({
                  ...v,
                  number: numberWithoutCode(v)
                }),
                {
                  cache: phoneValidationCache.current,
                  generateCacheKey: makePhoneValidatorCacheKey
                },
                {
                  allowedCodes: [defaultPhoneCode],
                  allowedCodesMessage: 'web.login.phone.errorwrongcountry'
                }
              ]
            }
          ]
        }),
        phoneCodes: supportedPhoneCodes,
        formProps: { dynamicValues: dynamicPhoneValues },
        classNames: {
          wrapperClassName: styles.phoneInputWrapper
        }
      }
    : {
        type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
        name: 'email',
        inputType: emailInputType,
        placeholder: 'register.steps.welcome.emailPlaceholder',
        ...(!withoutEmailValidation && {
          validationTypes: [
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.EMAIL,
              parameters: ['register.error.emailValidation']
            }
          ]
        }),
        'data-role': 'register-email-input',
        size: inputSize,
        domains,
        isDomainValidationEnabled: isEnabled,
        classNames: {
          misspellHintClassName: styles.misspellHintClassName
        }
      }
];

export const buildExistingFormComponents = ({
  registrationType,
  isLoading,
  handleSendCodeToExistingPhone,
  handleSendChangePasswordLinkToExistingEmail
}) => {
  if (registrationType === REGISTRATION_TYPES.phone) {
    return [
      {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        name: 'existingPhoneNote',
        label: 'web.forgotpassword.phone.placeholder',
        size: 's',
        isClearErrorsOnChange: true,
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
      },
      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'web.forgotpassword.phone.buttonsend',
        size: 'xl',
        intent: 'primary',
        actionType: 'color1',
        disabled: isLoading,
        isLoading,
        onClick: handleSendCodeToExistingPhone
      }
    ];
  }

  return [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'existingEmailNote',
      label: 'web.forgotpassword.email.placeholder',
      size: 's',
      isClearErrorsOnChange: true,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.forgotpassword.phone.buttonsend',
      size: 'xl',
      intent: 'primary',
      actionType: 'color1',
      disabled: isLoading,
      isLoading,
      onClick: handleSendChangePasswordLinkToExistingEmail
    }
  ];
};

export const buildQuickRegistrationFormComponents = ({
  getRegistrationComponents,
  styles
}) => [
  ...getRegistrationComponents(),
  {
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    value: 'shortReg.register',
    'data-role': 'register-submit-button',
    size: 'xl',
    intent: 'primary',
    actionType: 'color1',
    classNames: { className: styles.quickRegistrationSubmitButtonClass }
  }
];

export const buildRegistrationFormComponents = ({
  getRegistrationComponents,
  passwordRulesList,
  authConfig,
  handleAuthViaSocialSuccess,
  handleAuthViaSocialValidation,
  handleAuthViaSocialError,
  loginPage,
  styles,
  isPasswordFieldAutofocus,
  redirectUrl
}) => [
  ...getRegistrationComponents(),
  {
    type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
    name: 'password',
    placeholder: 'register.steps.welcome.passwordPlaceholder',
    validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
    rulesList: passwordRulesList,
    'data-role': 'register-password-input',
    showRulesOnChange: true,
    size: 's',
    isAutoFocus: isPasswordFieldAutofocus
  },
  ...(authConfig?.isShowPromoCodeOnRegistration
    ? [{ type: REGISTER_COMPONENTS_TYPES.PROMO_CODE }]
    : []),
  {
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    value: 'shortReg.register',
    'data-role': 'register-submit-button',
    size: 'xl',
    intent: 'primary',
    actionType: 'color1',
    classNames: { className: styles.submitButtonClass }
  },
  ...(authConfig?.isAuthViaSocialsEnabled
    ? [
        {
          type: REGISTER_COMPONENTS_TYPES.AUTH_VIA_SOCIAL,
          'data-role': 'register-via-google',
          authType: AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION,
          onSuccess: handleAuthViaSocialSuccess,
          onValidate: handleAuthViaSocialValidation,
          onError: handleAuthViaSocialError
        }
      ]
    : []),
  {
    type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
    name: 'confirmAge21',
    label: 'register.steps.welcome.age21',
    size: 's',
    'data-role': 'register-checkbox-confirm-age',
    classNames: {
      checkboxClassName: styles.checkboxClassName,
      checkboxRootClassName: styles.checkboxRootClassName
    },
    validationTypes: [
      {
        type: FORM_VALIDATION_TYPES.REQUIRED,
        parameters: ['validators.requiredValidator.mandatoryProof']
      }
    ],
    LabelComponent: <CheckboxLabel />
  },
  {
    type: REGISTER_COMPONENTS_TYPES.LOG_IN_SUGGESTION,
    classNames: {
      haveAnAccountClassName: styles.haveAnAccountClassName,
      registerClassName: styles.registerClassName
    },
    textColor: 'txt_color_1',
    linkColor: 'txt_link',
    textSize: 'm',
    linkSize: 'm',
    to: `${loginPage}?from=registration-page${redirectUrl ? `&redirectUrl=${redirectUrl}` : ''}`,
    text: 'register.steps.welcome.haveAnAccount',
    linkText: 'register.steps.welcome.login'
  }
];
