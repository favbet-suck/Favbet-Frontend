import { useCallback, useContext, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { defaults } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  RECAPTCHA_PLACE,
  registerComponentsMap,
  useReCaptcha
} from '@namespace/auth';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import {
  usePhoneCode,
  useReferenceStore,
  useStepperCtxStore
} from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_ERRORS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  setFormErrors,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import {
  useLogin,
  useLoginSuccessRedirectLink,
  useSaveUser
} from '@namespace/user';
import { passwordRulesList } from '../../../../constants/forms';
import {
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap as customRegisterComponentsMap
} from '../../constants';
import { useRegisterSuccessRedirectLink } from '../../useRegisterSuccessRedirectLink';
import { RegistrationTypeRadio } from './RegistrationTypeRadio';
import { REGISTRATION_TYPES, useRegistrationType } from './useRegistrationType';

import styles from './index.module.css';

const shouldRedirectToEmailUpdate = (errors) => {
  const EMAIL_DUPLICATION_ERROR_CODE = 1599;
  const emailError = errors.find?.((i) => i.key === 'email');

  return emailError?.errorCode === EMAIL_DUPLICATION_ERROR_CODE;
};
const numberWithoutCode = (v) => v.number.replace(v.code, '');
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

const Single = ({ classNames = {}, ...props }) => {
  const { defaultCountryCode = '' } = props;
  const { formClassName = '' } = classNames;
  const { t, language } = useI18n();
  const { push } = useHistory();
  const formData = useStepperCtxStore('formData');
  const phoneValidationCache = useRef({});
  const [settings = {}] = useContext(SiteSettingsContext);

  const { otherSettings = {}, siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const {
    isRegistrationCheckboxAutofill = true,
    postConversionType,
    isShowBonusLabelOnRegistration = false,
    emailDomainValidation,
    registration = {}
  } = otherSettings;

  const {
    isPhoneRegistrationEnabled = false,
    defaultRegistrationType = 'email',
    supportedCountryCodes
  } = registration;

  const {
    secretQuestionAnswer = '',
    secretQuestion,
    phone = { isoCode: defaultCountryCode, number: '', code: '' },
    promo = ''
  } = formData;
  const { login: loginPage, registerEmailUpdate } = useGeneralRoutes();
  const { login } = useLogin();
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);
  const phoneCodes = useReferenceStore('phoneCodes');

  const saveUser = useSaveUser();
  const { authConfig = {} } = useOtherSettings();
  const { domains, isEnabled } = emailDomainValidation;

  const supportedPhoneCodes = supportedCountryCodes?.length
    ? phoneCodes.filter(({ iso1Code }) =>
        supportedCountryCodes.includes(iso1Code)
      ) || phoneCodes
    : phoneCodes;

  const defaultPhoneCode = usePhoneCode(defaultCountryCode);

  const dynamicPhoneValues = useMemo(
    () => ({
      phone: {
        isoCode: defaultCountryCode,
        code: defaultPhoneCode,
        number: defaultPhoneCode
      }
    }),
    [defaultCountryCode, defaultPhoneCode]
  );

  const defaultValues = {
    secretQuestionAnswer,
    secretQuestion,
    phone,
    promo,
    confirmAge21: isRegistrationCheckboxAutofill,
    confirmRulesAgreements: isRegistrationCheckboxAutofill,
    confirmProcessingPersonalData: isRegistrationCheckboxAutofill,
    receiveNotifications: isRegistrationCheckboxAutofill
  };

  const formMethods = useFormMethods({ defaultValues });
  const { setError, trigger, clearErrors } = formMethods;

  const successLoginRedirectLink = useLoginSuccessRedirectLink();
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();

  const { registrationType, onRegistrationTypeChange } = useRegistrationType({
    clearErrors,
    defaultType: defaultRegistrationType,
    isEnabled: isPhoneRegistrationEnabled
  });

  const getEmailOnlyComponents = () => [
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      inputType: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.EMAIL,
          parameters: ['register.error.emailValidation']
        }
      ],
      'data-role': 'register-email-input',
      size: 'm',
      domains,
      isDomainValidationEnabled: isEnabled,
      classNames: {
        misspellHintClassName: styles.misspellHintClassName
      }
    }
  ];

  const getPhoneToggleComponents = () => [
    registrationType === REGISTRATION_TYPES.phone
      ? {
          type: FORM_COMPONENTS_TYPES.REG_PHONE,
          name: 'phone',
          label: 'register.steps.personalInfo.mobile',
          'data-role': 'reg-page-phone-field',
          size: 'm',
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
          ],
          phoneCodes: supportedPhoneCodes,
          formProps: { dynamicValues: dynamicPhoneValues },
          classNames: {
            wrapperClassName: styles.phoneInputWrapper
          }
        }
      : {
          type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
          name: 'email',
          inputType: 'email',
          label: 'register.steps.welcome.email',
          placeholder: 'register.steps.welcome.emailPlaceholder',
          validationTypes: [
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.EMAIL,
              parameters: ['register.error.emailValidation']
            }
          ],
          'data-role': 'register-email-input',
          size: 'm',
          domains,
          isDomainValidationEnabled: isEnabled,
          classNames: {
            misspellHintClassName: styles.misspellHintClassName
          }
        }
  ];

  const handleAuthViaSocialValidation = async () => {
    clearErrors();

    const isValidForm = await trigger([
      'confirmAge21',
      'confirmRulesAgreements',
      'receiveNotifications'
    ]);

    return isValidForm;
  };

  const handleAuthViaSocialSuccess = async (data) => {
    const { newReg } = data || {};

    try {
      login({
        nextPage: newReg
          ? successRegisterRedirectLink
          : successLoginRedirectLink,
        withAutoLogin: false
      });

      if (newReg) {
        logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
          country: defaultCountryCode,
          promoCode: 'no code',
          location: locationFrom || '',
          language
        });
      }
    } catch (error) {
      logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
    }
  };

  const handleAuthViaSocialError = (error) => {
    setFormErrors({
      errors: [
        {
          key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
          error: true,
          message: t('web.login.error.socialloginerror')
        }
      ],
      setError
    });

    logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });

    console.error(error);
  };

  const CheckboxLabel = () => {
    return (
      <AText component="span" size="m">
        {t('register.steps.welcome.confirmRulesAgreements')}
        <AText
          data-role="register-link-agreement"
          breed="B"
          color="accent_color_6"
          component={LocalizedLink}
          to="/offer_agreement"
          className={clsx([styles.link, styles.linkUnderline])}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_1')}
        </AText>
        <AText
          data-role="register-link-conditions"
          breed="B"
          color="accent_color_6"
          component={LocalizedLink}
          to="/rules"
          className={clsx([styles.link, styles.linkUnderline])}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_2')}
        </AText>
        <AText
          data-role="register-link-policy"
          breed="B"
          color="accent_color_6"
          component={LocalizedLink}
          to="/privacy_policy"
          className={clsx([styles.link, styles.linkUnderline])}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_3')}
        </AText>
        {t('register.steps.welcome.confirmRulesAgreement_4')}
      </AText>
    );
  };

  const getRegistrationComponents = () => {
    return isPhoneRegistrationEnabled
      ? getPhoneToggleComponents()
      : getEmailOnlyComponents();
  };

  const componentsList = [
    ...getRegistrationComponents(),
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      rulesList: passwordRulesList,
      'data-role': 'register-password-input',
      showRulesOnChange: true,
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'shortReg.register',
      'data-role': 'register-submit-button',
      size: 'xl',
      intent: 'primary',
      actionType: 'color4',
      classNames: { className: styles.submitButtonClass },
      ...(isShowBonusLabelOnRegistration && {
        badgeText: t('web.registrationbutton.bonuslabel')
      })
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
      type: REGISTER_COMPONENTS_TYPES.LOG_IN_SUGGESTION,
      classNames: {
        haveAnAccountClassName: styles.haveAnAccountClassName,
        registerClassName: styles.registerClassName
      },
      textColor: 'txt_color_2',
      to: `${loginPage}?from=registration-page`,
      text: 'register.steps.welcome.haveAnAccount',
      linkText: 'register.steps.welcome.login'
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmAge21',
      label: 'register.steps.welcome.age21',
      size: 'm',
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
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'receiveNotifications',
      label: 'register.steps.welcome.commercialMailing',
      size: 'm',
      'data-role': 'register-checkbox-confirm-mailing',
      classNames: {
        checkboxClassName: styles.checkboxClassName,
        checkboxRootClassName: styles.checkboxRootClassName
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmRulesAgreements',
      LabelComponent: <CheckboxLabel />,
      size: 'm',
      'data-role': 'register-checkbox-privacy',
      className: styles.checkboxWrapper,
      classNames: {
        checkboxInputClassName: styles.checkboxInput,
        checkboxClassName: styles.checkboxClassName,
        checkboxRootClassName: styles.checkboxRootClassName
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    }
  ];
  const { from: locationFrom } = useSearchParams();

  const submit = useCallback(
    async (fields) => {
      const reCaptchaData = await loadCaptchaToken();

      const input = {
        ...fields,
        language,
        reCaptchaData,
        ...(isPhoneRegistrationEnabled &&
        registrationType === REGISTRATION_TYPES.phone
          ? { phone: fields.phone }
          : { email: fields.email }),
        confirmAge:
          fields.confirmAge21 &&
          fields.confirmRulesAgreements &&
          fields.confirmProcessingPersonalData,
        secretQuestionAnswer:
          isPhoneRegistrationEnabled &&
          registrationType === REGISTRATION_TYPES.phone
            ? fields.phone?.number || '-'
            : '-',
        country: defaultCountryCode,
        currency: defaultCurrency
      };
      const validInput = defaults(input, shortRegisterRestData);
      const [error, data] = await asyncAttempt(saveUser, validInput);

      if (error) {
        if (shouldRedirectToEmailUpdate(error)) {
          push(registerEmailUpdate);
          return error;
        }

        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
        setFormErrors({
          errors: error,
          setError,
          ...(isPhoneRegistrationEnabled &&
            registrationType === REGISTRATION_TYPES.phone && {
              inputsFieldsMap: { phoneNumber: 'phone' }
            })
        });

        return error;
      }

      const { userInfo = {} } = data;

      login({
        type:
          isPhoneRegistrationEnabled &&
          registrationType === REGISTRATION_TYPES.phone
            ? 'phone'
            : 'email',
        username:
          isPhoneRegistrationEnabled &&
          registrationType === REGISTRATION_TYPES.phone
            ? fields.phone?.number
            : fields.email,
        password: fields.password,
        nextPage: successRegisterRedirectLink,
        withAutoLogin: false
      });
      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        country: fields.country || defaultCountryCode,
        promoCode: fields.promo || 'no code',
        location: locationFrom || '',
        userId: userInfo.id,
        language
      });
      logPostConversionTracking(
        LOG_ACTIONS.POST_REGISTRATION,
        postConversionType
      );

      return data;
    },
    [
      saveUser,
      language,
      setError,
      login,
      defaultCountryCode,
      loadCaptchaToken,
      registrationType,
      locationFrom,
      postConversionType,
      successRegisterRedirectLink,
      defaultCurrency,
      push,
      registerEmailUpdate,
      isPhoneRegistrationEnabled
    ]
  );

  return (
    <>
      {isPhoneRegistrationEnabled && (
        <Box className={styles.registrationTypeRadioWrapper}>
          <RegistrationTypeRadio
            type={registrationType}
            onChange={onRegistrationTypeChange}
          />
        </Box>
      )}

      <FormBuilder
        wrapperClassName={clsx(
          formClassName,
          isPhoneRegistrationEnabled &&
            styles.formClassNameWithPhoneRegistration
        )}
        componentsMap={{
          ...registerComponentsMap,
          ...customRegisterComponentsMap
        }}
        components={componentsList}
        onSubmit={submit}
        formMethods={formMethods}
        formProps={{
          isShowPhoneMask: true,
          defaultCountryCode,
          ...props
        }}
      />
    </>
  );
};

export default Single;
