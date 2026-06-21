import { useCallback, useContext, useMemo, useRef } from 'react';
import { defaults } from 'lodash-es';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  RECAPTCHA_PLACE,
  registerComponentsMap,
  useReCaptcha
} from '@namespace/auth';
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_ERRORS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  setFormErrors,
  useFormMethods
} from '@namespace/forms';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  categoryToPriorityMap,
  useNotifications
} from '@namespace/notifications';
import { useIsAuthInModalOpened } from '@namespace/page-in-modal';
import { useHistory, useSearchParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { useLogin, useSaveUser } from '@namespace/user';
import { useUserSettings } from '@namespace/user/src/store';
import { getPasswordRulesList } from '../../../../constants/forms';
import {
  STEP_COMPONENTS_TYPES,
  stepComponentsMap
} from './components/constants';

import styles from './index.module.css';

const DEFAULT_COUNTRY = 'EG';

const isEmailDuplicated = (errors) => {
  const EMAIL_DUPLICATION_ERROR_CODE = 1599;
  const emailError = errors.find?.((i) => i.key === 'email');

  return emailError?.errorCode === EMAIL_DUPLICATION_ERROR_CODE;
};
const numberWithoutCode = (v) => v.number.replace(v.code, '');
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

const Single = ({ classNames = {}, ...props }) => {
  const { bTag: { affiliateId = '' } = {} } = useUserSettings(['bTag']);
  const { formClassName = '' } = classNames;
  const { t, language } = useI18n();
  const phoneValidationCache = useRef({});
  const { push } = useHistory();
  const { successNotification } = useNotifications();
  const formData = useStepperCtxStore('formData');

  const [settings = {}] = useContext(SiteSettingsContext);
  const cookieCountry = getCookie(COOKIES_KEYS.COUNTRY_ID, '');
  const { otherSettings = {}, welcomePacks = [] } = settings;

  const { isRegistrationCheckboxAutofill = true } = otherSettings;
  const {
    secretQuestionAnswer = '',
    secretQuestion,
    phone = { isoCode: '', number: '', code: '' },
    promo = ''
  } = formData;
  const { login: loginModal, loginPage, deposit } = useGeneralRoutes();
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);
  const {
    postConversionType,
    minMaxUserPasswordLength,
    isEnableWelcomePack = true
  } = useOtherSettings();
  const saveUser = useSaveUser();
  const isAuthInModal = useIsAuthInModalOpened();
  const { login } = useLogin({
    isModalLogin: isAuthInModal,
    shouldSetLocalStorageLoginValue: true
  });

  const defaultValues = {
    secretQuestionAnswer,
    secretQuestion,
    phone,
    promo,
    confirmAge21: isRegistrationCheckboxAutofill,
    confirmRulesAgreements: isRegistrationCheckboxAutofill,
    confirmProcessingPersonalData: isRegistrationCheckboxAutofill,
    receiveNotifications: isRegistrationCheckboxAutofill,
    ...(isEnableWelcomePack
      ? { welcomePackId: String(welcomePacks[0]?.welcomePackId) }
      : {})
  };

  const formMethods = useFormMethods({ defaultValues });
  const { setError } = formMethods;

  const dynamicPhoneValues = useMemo(
    () => ({
      phone: {
        isoCode: DEFAULT_COUNTRY,
        code: '',
        number: ''
      }
    }),
    []
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_PHONE,
      name: 'phone',
      label: 'register.steps.personalInfo.mobile',
      'data-role': 'reg-page-phone-field',
      classNames: {
        labelClassName: styles.label,
        iconContainerClassName: styles.phoneFlag
      },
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
      formProps: { dynamicValues: dynamicPhoneValues },
      inputSize: 's'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      classNames: {
        labelClassName: styles.label
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.EMAIL,
          parameters: ['register.error.emailValidation']
        }
      ],
      'data-role': 'register-email-input',
      size: 's'
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      rulesList: getPasswordRulesList(minMaxUserPasswordLength),
      classNames: {
        rulesListWrapper: styles.rulesListWrapper,
        rulesListItem: styles.rulesListItem,
        labelClassName: styles.label
      },
      'data-role': 'register-password-input',
      showRulesOnChange: true,
      hideRulesOnBlur: true,
      size: 's'
    },
    {
      type: FORM_COMPONENTS_TYPES.WELCOME_PACK_RADIO_SELECT,
      name: 'welcomePackId',
      'data-role': 'welcome-pack-radio-select',
      gap: 'xs',
      SnippetComponent: HTMLSnippet,
      affiliateId,
      isEnableWelcomePack
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'shortReg.register',
      'data-role': 'register-submit-button',
      size: 'l',
      classNames: { className: styles.submitButtonClass }
    },
    {
      type: STEP_COMPONENTS_TYPES.TERMS_INFO
    }
  ];
  const { from: locationFrom, redirectUrl } = useSearchParams();

  const submit = useCallback(
    async (fields) => {
      const reCaptchaData = await loadCaptchaToken();
      const input = {
        ...fields,
        language,
        reCaptchaData,
        phone: fields.phone,
        currency: 'EGP',
        confirmAge:
          fields.confirmAge21 &&
          fields.confirmRulesAgreements &&
          fields.confirmProcessingPersonalData,
        secretQuestionAnswer: fields.phone.number,
        clubUser: 1,
        country: cookieCountry || DEFAULT_COUNTRY
      };
      const validInput = defaults(input, shortRegisterRestData);
      const requestData = await saveUser(validInput)
        .then((data) => {
          const { response = {} } = data;
          login({
            username: fields.email,
            nextPage: deposit,
            password: fields.password,
            withAutoLogin: false
          });
          successNotification({
            message: t('web.registration.notification.success'),
            priority: categoryToPriorityMap.RESPONSE_TO_ACTION
          });
          logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
            country: fields.country || DEFAULT_COUNTRY,
            promoCode: fields.promo || 'no code',
            location: locationFrom || '',
            userId: response.id,
            label: 'email',
            language
          });
          logPostConversionTracking(
            LOG_ACTIONS.POST_REGISTRATION,
            postConversionType
          );
        })
        .catch((error) => {
          if (isEmailDuplicated(error)) {
            setFormErrors({
              errors: [
                {
                  key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
                  error: true,
                  message: t('web.error.email_already_used')
                }
              ],
              setError
            });

            return error;
          }

          if (error.find((item) => item.key === 'countryId')) {
            setFormErrors({
              errors: [
                {
                  key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
                  error: true,
                  message: t('regForm.globalError.countryId.error')
                }
              ],
              setError
            });
            logAction(LOG_ACTIONS.REGISTRATION_FAILED_COUNTRY_ID, {
              message: `Not supported country ${cookieCountry}`
            });
            return error;
          }
          console.log('error', error);
          logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
          setFormErrors({
            errors: error,
            setError,
            inputsFieldsMap: { phoneNumber: 'phone' }
          });

          return error;
        });
      return requestData;
    },
    [
      saveUser,
      language,
      setError,
      login,
      push,
      t,
      login,
      DEFAULT_COUNTRY,
      loadCaptchaToken,
      cookieCountry,
      locationFrom,
      postConversionType
    ]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{ ...registerComponentsMap, ...stepComponentsMap }}
      components={componentsList}
      onSubmit={submit}
      formMethods={formMethods}
      formProps={{
        isShowPhoneMask: true,
        country: DEFAULT_COUNTRY,
        ...props
      }}
    >
      <HaveAnAccount
        classNames={{ haveAnAccountClassName: styles.haveAnAccountClassName }}
        to={
          isAuthInModal
            ? `${loginModal}?from=registration-page${
                redirectUrl ? `&redirectUrl=${redirectUrl}` : ''
              }`
            : loginPage
        }
        text="register.steps.welcome.haveAnAccount"
        textColor="txt_color_1"
        textSize="m"
        linkText="register.steps.welcome.login"
        linkSize="m"
        linkColor="txt_link"
        linkBreed="R"
      />
    </FormBuilder>
  );
};

export default Single;
