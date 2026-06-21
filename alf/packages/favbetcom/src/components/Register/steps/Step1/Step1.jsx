import { useEffect } from 'react';
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import {
  getCountryIdFromCookie,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS
} from '@namespace/helpers';
import OverallAgreementsCheckboxLabel from './OverallAgreementsCheckboxLabel';
import { useUkraineRegRedirect } from './useUkraineRegRedirect';

import styles from './index.module.css';

const Step1 = ({ onStepSuccess, classNames = {} }) => {
  const { formClassName = '' } = classNames;
  const formData = useStepperCtxStore('formData');
  const {
    email = '',
    password = '',
    country = getCountryIdFromCookie(),
    currency = '',
    confirmRulesAgreements = true
  } = formData;

  const { login: loginPage } = useGeneralRoutes();
  const { emailDomainValidation } = useOtherSettings();
  const { domains, isEnabled } = emailDomainValidation;

  const defaultValues = {
    email,
    password,
    country,
    currency,
    confirmRulesAgreements
  };
  const formMethods = useFormMethods({ defaultValues });
  const { watch } = formMethods;
  const countryFieldValue = watch('country', '');
  const currencyFieldValue = watch('currency');

  const uaRegRedirectUrl = useUkraineRegRedirect();

  const isTester =
    getLocalStorageValue(LOCAL_STORAGE_KEYS.TESTER) || window.IS_SSR;

  useEffect(() => {
    if (!isTester && uaRegRedirectUrl) {
      window.location.replace(uaRegRedirectUrl);
    }
  }, [uaRegRedirectUrl]);

  if (!isTester && uaRegRedirectUrl) {
    return null;
  }

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      size: 'm',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.EMAIL_ASYNC
      ],
      'data-role': 'email',
      isClearErrorsOnChange: true,
      domains,
      isDomainValidationEnabled: isEnabled
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'password',
      'data-role': 'password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      isOnChangeValidation: true,
      showRulesOnChange: true,
      withStandardRules: true,
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_COUNTRY_SELECT,
      name: 'country',
      'data-role': 'country',
      label: 'register.steps.personalinfo.selectcountry',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      noResetFormData: true,
      customSelectHandler: ({ value }) => {
        formMethods.setValue('country', value);

        return value;
      },
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_CURRENCY_SELECT,
      name: 'currency',
      'data-role': 'currency',
      label: 'register.steps.welcome.currency',
      placeholder: 'register.steps.welcome.currencyPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      noResetFormData: true,
      onValueChange: (value) => {
        // TODO: To find out the reason why "formMethods.watch()" in parent's scope
        // doesn't track for updates made by ".setValue()"

        formMethods.setValue('currency', value);
      },
      customSelectHandler: ({ value }) => {
        formMethods.setValue('currency', value);

        return value;
      },
      classNames: { currencyInfo: styles.currencyInfo },
      size: 'm',
      noCurrencyListInfo: true,
      infoProps: {
        'data-role': 'currency-info'
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'register.steps.continue',
      size: 'xl',
      'data-role': 'continue',
      classNames: { className: styles.buttonSpace },
      secondaryElement: (
        <HaveAnAccount
          key="secondary-element"
          linkColor="accent_color_2"
          textColor="txt_color_2"
          to={`${loginPage}?from=registration-page`}
          text="register.steps.welcome.haveAnAccount"
          linkText="register.steps.welcome.login"
          classNames={{
            registerClassName: styles.haveAnAccount,
            haveAnAccountClassName: styles.haveAnAccountLink
          }}
        />
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmRulesAgreements',
      LabelComponent: <OverallAgreementsCheckboxLabel />,
      size: 'm',
      classNames: { wrapperClassName: styles.overallAgreements },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    }
  ];

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      components={componentsList}
      formConfig={{ defaultValues }}
      formProps={{
        defaultCountryCode: country,
        country: countryFieldValue,
        currency: currencyFieldValue
      }}
      onSubmit={onStepSuccess}
    />
  );
};

export default Step1;
