import { useCallback, useMemo, useRef } from 'react';
import { defaults } from 'lodash-es';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap
} from '@namespace/auth';
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import RegisterAccordion from '@namespace/auth/src/components/Register/components/RegisterAccordion';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  setFormErrors,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt, getCountryIdFromCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { saveUser, useLogin } from '@namespace/user';
import { passwordRulesList } from '../../../../constants/forms';

import styles from './index.module.css';

const numberWithoutCode = (v) => v.number.replace(v.code, '');
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

const Single = ({ classNames = {}, ...props }) => {
  const {
    defaultCountryCode = '',
    autoSetPhoneIfCountryChanged = false,
    privacyPolicyLink = '',
    termsAndConditionsLink = ''
  } = props;
  const { formClassName = '' } = classNames;
  const { language } = useI18n();
  const formData = useStepperCtxStore('formData');
  const phoneValidationCache = useRef({});
  const {
    secretQuestionAnswer = '',
    secretQuestion,
    confirmAge = true,
    phone = { number: '', isoCode: '', code: '' },
    promo = ''
  } = formData;
  const { login: loginPage, registerSuccess } = useGeneralRoutes();
  const { login } = useLogin();
  const country = getCountryIdFromCookie() || defaultCountryCode;

  const defaultValues = {
    secretQuestionAnswer,
    country,
    secretQuestion,
    confirmAge,
    phone,
    promo
  };
  const { from: locationFrom } = useSearchParams();
  const formMethods = useFormMethods({ defaultValues });
  const { postConversionType } = useOtherSettings();
  const { setError, watch } = formMethods;

  // In order to turn "watcher" on, it's required to set default value: " '' " (empty string)
  const countryFieldValue = watch('country', '');

  const currencyFieldValue = watch('currency');

  const dynamicValueIsoCode =
    (autoSetPhoneIfCountryChanged && countryFieldValue) || country;

  const dynamicValues = useMemo(
    () => ({
      phone: {
        isoCode: dynamicValueIsoCode,
        code: '',
        number: ''
      }
    }),
    [dynamicValueIsoCode]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_COUNTRY_SELECT,
      name: 'country',
      'data-role': 'reg-countries-select',
      label: 'register.steps.personalInfo.selectCountry',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_PHONE,
      name: 'phone',
      'data-role': 'reg-phone-select',
      label: 'register.steps.personalInfo.mobile',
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
            }
          ]
        }
      ],
      size: 'm',
      formProps: { dynamicValues }
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      'data-role': 'register-email-input',
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      inputType: 'password',
      name: 'password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      rulesList: passwordRulesList,
      'data-role': 'register-password-input',
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_CURRENCY_SELECT,
      name: 'currency',
      label: 'register.steps.welcome.currency',
      placeholder: 'register.steps.welcome.currencyPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      'data-role': 'register-currency-select',
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promo',
      'data-role': 'register-promo-input',
      label: 'register.steps.welcome.promoCode',
      placeholder: 'register.steps.welcome.promoCodePlaceholder',
      size: 'm'
    },
    {
      type: REGISTER_COMPONENTS_TYPES.CONFIRM_AGE_COMBINED_FIELD,
      name: 'confirmAge',
      size: 'm',
      'data-role': 'register-checkbox-confirm-age',
      privacyPolicyLink,
      termsAndConditionsLink,
      classNames: {
        checkboxInputClassName: styles.checkboxInput
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.confirmAge']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'shortReg.register',
      'data-role': 'register-submit-button',
      size: 'xl'
    }
  ];

  const onSubmit = useCallback(
    async (fields) => {
      const input = {
        ...fields,
        language,
        phone: fields.phone,
        secretQuestionAnswer: fields.phone.number,
        clubUser: 1
      };
      const validInput = defaults(input, shortRegisterRestData);
      const [error, data] = await asyncAttempt(saveUser, validInput);
      if (error) {
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
        setFormErrors({
          errors: error,
          setError,
          inputsFieldsMap: { phoneNumber: 'phone' }
        });
        return error;
      }

      const { userInfo = {} } = data;
      login({
        username: fields.email,
        password: fields.password,
        nextPage: registerSuccess,
        withAutoLogin: false
      });
      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        country: fields.country,
        promoCode: fields.promo || 'no code',
        userId: userInfo.id,
        location: locationFrom || '',
        language
      });
      logPostConversionTracking(
        LOG_ACTIONS.POST_REGISTRATION,
        postConversionType
      );
      return data;
    },
    [
      language,
      setError,
      login,
      registerSuccess,
      locationFrom,
      postConversionType
    ]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{ ...registerComponentsMap }}
      components={componentsList}
      onSubmit={onSubmit}
      formMethods={formMethods}
      formProps={{
        ...props,
        defaultCountryCode:
          (autoSetPhoneIfCountryChanged && countryFieldValue) || country,
        country: countryFieldValue,
        currency: currencyFieldValue
      }}
    >
      <HaveAnAccount
        to={`${loginPage}?from=registration-page`}
        text="register.steps.welcome.haveAnAccount"
        linkText="register.steps.welcome.login"
      />
      <div>
        <RegisterAccordion
          title="register.steps.welcome.messages.whyRegister"
          content="register.steps.welcome.messages.whyRegisterDetails"
          arrowUpName="icons/general/nav/arrow-up"
          arrowDownName="icons/general/nav/arrow-down"
        />
        <RegisterAccordion
          title="register.steps.welcome.messages.dataProtection"
          content="register.steps.welcome.messages.dataProtectionDetails"
          arrowUpName="icons/general/nav/arrow-up"
          arrowDownName="icons/general/nav/arrow-down"
        />
      </div>
    </FormBuilder>
  );
};

export default Single;
