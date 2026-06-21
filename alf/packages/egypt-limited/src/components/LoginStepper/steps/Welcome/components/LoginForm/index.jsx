import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  RECAPTCHA_PLACE,
  RECAPTCHA_VERSION,
  reCaptchaHeaders,
  useReCaptcha
} from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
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
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';
import { useSearchParams } from '@namespace/router';
import { useLogin } from '@namespace/user';
import {
  LOGIN_DATA_COMPONENTS_TYPE,
  loginDataComponentsMap
} from '../../constants';

import styles from './index.module.css';

const DEFAULT_COUNTRY = 'EG';

const numberWithoutCode = (v) => v.number.replace(v.code, '');
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

export const LoginForm = ({
  isMethodEmail,
  usernameType = 'email',
  labels = {},
  placeholders = {},
  requiredFields = {},
  showSections = {},
  textFields = {},
  classNames = {},
  onStepSuccess,
  onExternalError,
  size = 's',
  isOpenFromPopup
}) => {
  const { t } = useI18n();
  const phoneValidationCache = useRef({});
  const [rememberMe, setRememberMe] = useState(false);
  const isAuthInModal = useIsAuthInModalOpened();
  const { register, registerPage } = useGeneralRoutes();
  const formData = useStepperCtxStore('formData');
  const { email: username, password, captcha } = formData;
  const [captchaRetryCount, setCaptchaRetryCount] = useState(0);
  const [showReCaptchaSection, setShowReCaptchaSection] = useState(false);
  const fastLoginGlobalErrorMessage = getSessionStorageValue(
    'fastLoginError',
    ''
  );

  const inputType = isMethodEmail ? 'email' : 'phone';

  const { username: fastLoginUserName = '', password: fastLoginPassword = '' } =
    getSessionStorageValue('loginFormData', {});

  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.LOGIN);
  const { close: closeModal } = useAuthorizationModal();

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

  const { postConversionType, reCaptchaConfig = {} } = useOtherSettings();
  const { reCaptchaRegexErrors = [] } = reCaptchaConfig;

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

  const {
    usernameLabel = t(`login.input.${inputType}`),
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
    buttonClassName = '',
    inputLabelClassName = '',
    inputClassName = '',
    inputWrapperClassName = '',
    forgotPassClassName = '',
    registerClassName = '',
    rememberMeClassName = ''
  } = classNames;
  const { buttonText = t('login.btn.submit') } = textFields;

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

  const { from: locationFrom, redirectUrl, popup } = useSearchParams();

  const onSuccess = useCallback(({ userId }) => {
    onStepSuccess?.();
    logPostConversionTracking(LOG_ACTIONS.POST_LOGIN, postConversionType);
    logAction(LOG_ACTIONS.LOGIN, {
      userId,
      location: locationFrom || '',
      label: inputType
    });

    closeModal(true);
  }, []);

  const { login, isLoading } = useLogin({
    onSuccess,
    onError,
    loadCaptchaToken,
    isModalLogin: true,
    shouldSetLocalStorageLoginValue: true
  });

  const submit = useCallback(
    (obj) => {
      // eslint-disable-next-line no-shadow
      const { email, phone, password, captcha, reCaptchaToken } = obj;

      const reCaptchaParams = reCaptchaHeaders(
        reCaptchaToken,
        RECAPTCHA_PLACE.LOGIN,
        RECAPTCHA_VERSION.V2
      );

      const userNameValue = isMethodEmail ? email : phone?.number;

      const newCredentials = {
        type: inputType,
        username: userNameValue,
        password,
        captcha,
        reCaptchaParams,
        showReCaptchaSection
      };

      login(newCredentials);
    },
    [isOpenFromPopup, login]
  );

  const checkRememberMe = useCallback(() => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.REMEMBER_ME, !rememberMe);
    setRememberMe(!rememberMe);
  }, [rememberMe]);

  const methodComponent = isMethodEmail
    ? {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        inputType: usernameType === 'email' ? 'email' : 'text',
        'data-role': 'login-page-login-input',
        name: 'email',
        label: usernameLabel,
        placeholder: usernamePlaceholder,
        required: usernameNativeRequired,
        classNames: {
          inputClassName: `${inputClassName} ${usernameClassName}`,
          labelClassName: inputLabelClassName,
          wrapperClassName: `${inputWrapperClassName} ${usernameWrapperClassName}`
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
      }
    : {
        type: FORM_COMPONENTS_TYPES.REG_PHONE,
        name: 'phone',
        label: usernameLabel,
        placeholder: usernamePlaceholder,
        required: usernameNativeRequired,
        'data-role': 'login-page-login-input',
        classNames: {
          labelClassName: inputLabelClassName,
          wrapperClassName: `${inputWrapperClassName} ${usernameWrapperClassName}`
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
        inputSize: 's',
        autoComplete: rememberMe ? 'on' : 'off'
      };

  const componentsList = [
    methodComponent,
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
      size: 's',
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
      className: clsx([forgotPassClassName, styles.forgotPassClassName]),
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
    classNames: {
      className: `${buttonClassName} ${styles.regBtn}`
    },
    size: 'l'
  });

  if (showRegisterSection) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.REGISTER,
      linkText: t('login.helpers.register'),
      text: t('login.helpers.noAccount'),
      to:
        isAuthInModal || popup === 'profile-menu'
          ? `${register}?from=login-page${
              redirectUrl ? `&redirectUrl=${redirectUrl}` : ''
            }${popup === 'profile-menu' ? `&popup=profile-menu` : ''}`
          : registerPage,
      classNames: {
        registerClassName,
        haveAnAccountClassName: styles.haveAnAccountClassName,
        haveAnAccountTitleClassName: styles.haveAnAccountTitleClassName
      }
    });
  }

  return (
    <FormBuilder
      components={componentsList}
      formMethods={formMethods}
      formProps={{ isLoading }}
      componentsMap={loginDataComponentsMap}
      onSubmit={submit}
      wrapperClassName={formClassName}
    />
  );
};
