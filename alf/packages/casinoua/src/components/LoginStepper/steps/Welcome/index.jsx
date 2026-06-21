import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  RECAPTCHA_PLACE,
  RECAPTCHA_VERSION,
  reCaptchaHeaders,
  useLoginType,
  useReCaptcha
} from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  usePhoneCode,
  useReferenceState,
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
import {
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  removeSessionStorageItem,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { useLogin, useLoginSuccessRedirectLink } from '@namespace/user';
import { useRegisterSuccessRedirectLink } from '../../../Register/useRegisterSuccessRedirectLink';
import {
  LOGIN_DATA_COMPONENTS_TYPE,
  loginDataComponentsMap
} from './constants';
import { LoginTypeRadio } from './LoginTypeRadio';
import { PhoneInfoMessage } from './PhoneInfoMessage';

import styles from './index.module.css';

const numberWithoutCode = (phone) => phone.number.replace(phone.code, '');

const makePhoneValidatorCacheKey = ({ number = '' }) => number;

const Welcome = ({
  usernameType = 'email',
  snippetId = '', // todo move param in fallbacks
  labels = {},
  placeholders = {},
  requiredFields = {},
  showSections = {},
  textFields = {},
  classNames = {},
  onStepSuccess,
  onExternalError,
  size = 'm',
  isOpenFromPopup
}) => {
  const { t, language } = useI18n();
  const [rememberMe, setRememberMe] = useState(false);
  const { register } = useGeneralRoutes();
  const formData = useStepperCtxStore('formData');
  const { email: username, password, captcha } = formData;
  const [captchaRetryCount, setCaptchaRetryCount] = useState(0);
  const [showReCaptchaSection, setShowReCaptchaSection] = useState(false);
  const fastLoginGlobalErrorMessage = getSessionStorageValue(
    'fastLoginError',
    ''
  );
  const { username: fastLoginUserName = '', password: fastLoginPassword = '' } =
    getSessionStorageValue('loginFormData', {});

  useReferenceState();

  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.LOGIN);

  useEffect(() => {
    setRememberMe(getLocalStorageValue(LOCAL_STORAGE_KEYS.REMEMBER_ME, false));
  }, [rememberMe]);

  const formMethods = useFormMethods({
    defaultValues: {
      email: username || fastLoginUserName,
      password: password || fastLoginPassword,
      captcha: captcha || ''
    }
  });

  const {
    postConversionType,
    reCaptchaConfig = {},
    isShowGambleawereOnLoginPage = false,
    authConfig = {},
    loginWithPhoneNumber
  } = useOtherSettings();
  const { reCaptchaRegexErrors = [] } = reCaptchaConfig;

  const {
    supportedCountryCodes,
    defaultCountryCode,
    isPhoneVerificationRequired
  } = loginWithPhoneNumber ?? {};

  const { setError, clearErrors } = formMethods;

  const { loginType, onLoginTypeChange } = useLoginType({ clearErrors });

  const {
    usernameLabel = t('login.input.email'),
    passwordLabel = t('login.input.password')
  } = labels;
  const {
    usernamePlaceholder = t('login.input.emailPlaceholder'),
    passwordPlaceholder = t('login.input.passwordPlaceholder')
  } = placeholders;
  const {
    usernameRequired = true,
    passwordRequired = true,
    usernameNativeRequired = false,
    passwordNativeRequired = false
  } = requiredFields;
  const {
    showRememberMeSection = false,
    showForgotPasswordSection = false,
    showRegisterSection = false,
    showCaptchaSection = false
  } = showSections;
  const {
    formClassName = '',
    usernameClassName = '',
    usernameWrapperClassName = '',
    passwordClassName = '',
    passwordWrapperClassName = '',
    inputLabelClassName = '',
    inputClassName = '',
    inputWrapperClassName = '',
    forgotPassClassName = '',
    registerClassName = '',
    rememberMeClassName = '',
    snippetClassName = '',
    authViaSocialClassName = '',
    loginTypeRadioWrapperClassName = ''
  } = classNames;
  const { buttonText = t('login.btn.submit') } = textFields;

  const phoneCodes = useReferenceStore('phoneCodes');

  const supportedPhoneCodes = supportedCountryCodes?.length
    ? phoneCodes.filter(({ iso1Code }) =>
        supportedCountryCodes.includes(iso1Code)
      ) || phoneCodes
    : phoneCodes;

  const defaultPhoneCode = usePhoneCode(defaultCountryCode);

  const phoneValidationCache = useRef({});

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

  useEffect(
    () => () => {
      removeSessionStorageItem('fastLoginError');
      removeSessionStorageItem('loginFormData');
    },
    []
  );

  useEffect(() => {
    if (fastLoginGlobalErrorMessage) {
      setFormErrors({
        errors: [
          {
            key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
            error: true,
            message: fastLoginGlobalErrorMessage
          }
        ],
        setError
      });
    }
  }, [fastLoginGlobalErrorMessage, setError]);

  const onError = useCallback(
    (errorCode, errors) => {
      if (errors) {
        if (showCaptchaSection) {
          setCaptchaRetryCount((state) => state + 1);
        }
        if (reCaptchaRegexErrors?.includes(errorCode)) {
          setShowReCaptchaSection(true);
        }
        if (!onExternalError || onExternalError(errorCode) !== false) {
          setFormErrors({
            errors,
            setError
          });
          logAction(LOG_ACTIONS.LOGIN_FAILED, { errorCode });
        }
      }
    },
    [onExternalError, setError, showCaptchaSection]
  );

  const { from: locationFrom } = useSearchParams();

  const onSuccess = useCallback(({ userId }) => {
    onStepSuccess?.();
    logPostConversionTracking(LOG_ACTIONS.POST_LOGIN, postConversionType);
    logAction(LOG_ACTIONS.LOGIN, {
      userId,
      location: locationFrom || ''
    });
  }, []);

  const { login, isLoading } = useLogin({
    onSuccess,
    onError,
    loadCaptchaToken
  });
  const successLoginRedirectLink = useLoginSuccessRedirectLink();
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();

  const actualSuccessLoginRedirectLink =
    !isOpenFromPopup && successLoginRedirectLink;

  const handleAuthViaSocialSuccess = async (data) => {
    const { newReg } = data || {};

    login({
      showReCaptchaSection: false,
      nextPage: newReg
        ? successRegisterRedirectLink
        : actualSuccessLoginRedirectLink,
      withAutoLogin: false
    });

    if (newReg) {
      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        promoCode: 'no code',
        location: locationFrom || '',
        language
      });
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

    const errorCode = error?.codeCode || error?.error;

    logAction(LOG_ACTIONS.LOGIN_FAILED, { errorCode });

    console.error(error);
  };

  const submit = useCallback(
    (obj) => {
      // eslint-disable-next-line no-shadow
      const { email, phone, password, captcha, reCaptchaToken } = obj;

      const reCaptchaParams = reCaptchaHeaders(
        reCaptchaToken,
        RECAPTCHA_PLACE.LOGIN,
        RECAPTCHA_VERSION.V2
      );
      // eslint-disable-next-line no-shadow
      const username = loginType === 'phone' ? phone.number : email;

      const newCredentials = {
        type: loginType,
        username,
        password,
        captcha,
        reCaptchaParams,
        showReCaptchaSection,
        nextPage: actualSuccessLoginRedirectLink
      };
      login(newCredentials);
    },
    [loginType, showReCaptchaSection, actualSuccessLoginRedirectLink, login]
  );

  const checkRememberMe = useCallback(() => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.REMEMBER_ME, !rememberMe);
    setRememberMe(!rememberMe);
  }, [rememberMe]);

  const firstComponent = useMemo(
    () =>
      loginType === 'phone'
        ? {
            type: FORM_COMPONENTS_TYPES.REG_PHONE,
            name: 'phone',
            label: 'web.login.phone.phoneinput',
            'data-role': 'login-page-phone-input',
            size,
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
            infoMessage: isPhoneVerificationRequired ? (
              <PhoneInfoMessage />
            ) : null,
            classNames: {
              labelClassName: inputLabelClassName,
              wrapperClassName: styles.phoneInputWrapper
            }
          }
        : {
            type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
            inputType: usernameType === 'email' ? 'email' : 'text',
            'data-role': 'login-page-login-input',
            name: 'email',
            label: usernameLabel,
            placeholder: usernamePlaceholder,
            required: usernameNativeRequired,
            classNames: {
              inputClassName: clsx([inputClassName, usernameClassName]),
              labelClassName: inputLabelClassName,
              wrapperClassName: clsx([
                inputWrapperClassName,
                usernameWrapperClassName
              ])
            },
            size,
            validationTypes: usernameRequired
              ? [
                  FORM_VALIDATION_TYPES.REQUIRED,
                  {
                    type: FORM_VALIDATION_TYPES.EMAIL,
                    parameters: ['register.error.emailValidation']
                  }
                ]
              : [],
            autoComplete: rememberMe ? 'on' : 'off'
          },
    [
      defaultPhoneCode,
      dynamicPhoneValues,
      inputClassName,
      inputLabelClassName,
      inputWrapperClassName,
      isPhoneVerificationRequired,
      loginType,
      rememberMe,
      size,
      supportedPhoneCodes,
      usernameClassName,
      usernameLabel,
      usernameNativeRequired,
      usernamePlaceholder,
      usernameRequired,
      usernameType,
      usernameWrapperClassName
    ]
  );

  const componentsList = [
    firstComponent,
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      'data-role': 'login-page-password-input',
      name: 'password',
      label: passwordLabel,
      placeholder: passwordPlaceholder,
      required: passwordNativeRequired,
      classNames: {
        inputClassName: `${passwordClassName} ${inputClassName}`,
        labelClassName: inputLabelClassName,
        wrapperClassName: `${passwordWrapperClassName} ${inputWrapperClassName} `
      },
      rulesList: [],
      size,
      validationTypes: passwordRequired ? [FORM_VALIDATION_TYPES.REQUIRED] : [],
      isOnChangeValidation: true,
      autoComplete: rememberMe ? 'on' : 'off'
    }
  ];

  if (showCaptchaSection) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.CAPTCHA_FIELD,
      name: 'captcha',
      placeholder: 'login.captcha.placeholder',
      allowClean: true,
      autoComplete: 'off',
      classNames: {
        captchaClassName: styles.captchaWrapper
      },
      size: 'm',
      errorCode: captchaRetryCount, // needed to refresh value of captcha
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    });
  }

  if (showRememberMeSection) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.REMEMBER_ME,
      checked: rememberMe,
      onChange: checkRememberMe,
      className: rememberMeClassName
    });
  }

  if (showForgotPasswordSection) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.FORGOT_PASSWORD,
      linkText: t('login.helpers.forgotPassword'),
      className: forgotPassClassName,
      isRememberMeEnable: showRememberMeSection,
      actionType: 'color1'
    });
  }

  if (showReCaptchaSection) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.RE_CAPTCHA,
      isOnChangeValidation: true,
      action: RECAPTCHA_PLACE.LOGIN,
      name: 'reCaptchaToken'
    });
  }

  componentsList.push({
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    'data-role': 'login-page-submit-btn',
    value: buttonText,
    intent: 'primary',
    actionType: 'color4',
    classNames: {
      className: styles.regBtn
    },
    size: 'xl'
  });

  if (authConfig?.isAuthViaSocialsEnabled) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.AUTH_VIA_SOCIAL,
      'data-role': 'login-via-social',
      authType: AUTH_VIA_SOCIAL_AUTH_TYPES.SIGN_IN,
      onSuccess: handleAuthViaSocialSuccess,
      onError: handleAuthViaSocialError,
      className: authViaSocialClassName
    });
  }

  if (showRegisterSection) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.REGISTER,
      linkText: t('login.helpers.register'),
      text: t('login.helpers.noAccount'),
      to: `${register}?from=login-page`,
      classNames: {
        registerClassName,
        haveAnAccountClassName: styles.haveAnAccountClassName
      }
    });
  }

  return (
    <>
      {Boolean(snippetId) && (
        <HTMLSnippet className={`${snippetClassName}`} snippetId={snippetId} />
      )}

      {loginWithPhoneNumber?.isEnabled && (
        <Box
          className={clsx(
            styles.loginTypeRadioWrapper,
            loginTypeRadioWrapperClassName
          )}
        >
          <LoginTypeRadio type={loginType} onChange={onLoginTypeChange} />
        </Box>
      )}

      <FormBuilder
        components={componentsList}
        formMethods={formMethods}
        formProps={{ isLoading }}
        componentsMap={loginDataComponentsMap}
        onSubmit={submit}
        wrapperClassName={formClassName}
      />

      {isShowGambleawereOnLoginPage && (
        <Box className={styles.gambleawere}>
          <img
            src="/minio/footer/snippets/gambleawere.svg"
            height="30px"
            alt="gambleawere"
          />
        </Box>
      )}
    </>
  );
};

export default Welcome;
