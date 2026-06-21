import { useCallback, useMemo } from 'react';
import {
  ACTION_LOCATIONS,
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { useLogin, useSaveUser } from '@namespace/user';
import HaveAnAccount from '../../../../../../common/HaveAnAccount';
import {
  passwordRulesList,
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap,
  shortRegisterRestData
} from '../../../../constants';
import RegisterAccordion from '../../../RegisterAccordion';
import numberWithoutCode from './utils/numberWithoutCode';

const Single = ({ classNames = {}, ...props }) => {
  const { defaultCountryCode = '' } = props;
  const { formClassName = '' } = classNames;
  const { language } = useI18n();
  const formData = useStepperCtxStore('formData');
  const {
    secretQuestionAnswer = '',
    secretQuestion = '',
    confirmAge = true,
    phone = { code: '', number: '' },
    promo = ''
  } = formData;
  const { login: loginPage, registerSuccess } = useGeneralRoutes();
  const { login } = useLogin();
  const { postConversionType } = useOtherSettings();
  const saveUser = useSaveUser();

  const defaultValues = {
    secretQuestionAnswer,
    country: defaultCountryCode,
    secretQuestion,
    confirmAge,
    phone,
    promo
  };

  const dynamicValues = useMemo(
    () => ({
      phone: {
        isoCode: defaultCountryCode,
        number: ''
      }
    }),
    [defaultCountryCode]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_COUNTRY_SELECT,
      name: 'country',
      label: 'register.steps.personalInfo.selectCountry',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_PHONE,
      name: 'phone',
      label: 'register.steps.personalInfo.mobile',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.PHONE_WITH_CODE,
          parameters: [
            (v) => ({
              ...v,
              number: numberWithoutCode(v)
            })
          ]
        }
      ],
      size: 'm',
      formProps: { dynamicValues }
    },
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.EMAIL_ASYNC
      ],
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
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promo',
      label: 'register.steps.welcome.promoCode',
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'shortReg.register',
      size: 'xl'
    },
    {
      type: REGISTER_COMPONENTS_TYPES.CONFIRM_AGE_COMBINED_FIELD,
      name: 'confirmAge',
      size: 'm',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.confirmAge']
        }
      ]
    }
  ];
  const { from: locationFrom } = useSearchParams();

  const submit = useCallback(
    async (fields) => {
      const inputFields = {
        ...shortRegisterRestData,
        ...fields,
        language,
        phone: fields.phone,
        secretQuestionAnswer: fields.phone.number
      };
      const [data, error] = await asyncAttempt(saveUser, inputFields);

      if (error) {
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
      }

      const { userInfo } = data;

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
    },
    [saveUser, formData, language]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{ ...registerComponentsMap }}
      components={componentsList}
      formConfig={{ defaultValues }}
      onSubmit={submit}
      formProps={{
        isShowPhoneMask: true,
        defaultCountryCode,
        ...props
      }}
    >
      <HaveAnAccount
        to={`${loginPage}?from=${ACTION_LOCATIONS.REGISTRATION_PAGE}`}
        text="register.steps.welcome.haveAnAccount"
        linkText="register.steps.welcome.login"
      />
      <div>
        <RegisterAccordion
          title="register.steps.welcome.messages.whyRegister"
          content="register.steps.welcome.messages.whyRegisterDetails"
        />
        <RegisterAccordion
          title="register.steps.welcome.messages.dataProtection"
          content="register.steps.welcome.messages.dataProtectionDetails"
        />
      </div>
    </FormBuilder>
  );
};

export default Single;
