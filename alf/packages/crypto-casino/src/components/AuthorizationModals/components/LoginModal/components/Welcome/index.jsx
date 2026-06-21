import { useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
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
  useReCaptcha
} from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { getDeviceInfoOptions, useDeviceStore } from '@namespace/device';
import {
  FORM_COMPONENTS_TYPES,
  FORM_ERRORS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  setFormErrors,
  structuringErrors,
  useFormMethods
} from '@namespace/forms';
import {
  COOKIES_KEYS,
  getCookie,
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  removeSessionStorageItem,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';
import { useURLParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { getBlockErrorMessage, useLogin } from '@namespace/user';
import { useUserSettings } from '@namespace/user/src/store';
import { MobileTitle } from '../../../MobileTitle';
import {
  LOGIN_DATA_COMPONENTS_TYPE,
  loginDataComponentsMap
} from './constants';

import styles from './index.module.css';

const Welcome = ({
  usernameType = 'email',
  snippetId = '', // todo move param in fallbacks
  placeholders = {},
  requiredFields = {},
  showSections = {},
  textFields = {},
  classNames = {},
  onStepSuccess,
  onExternalError,
  size = 'm',
  defaultCountryCode = 'TD'
}) => {
  const { t, language, timezone } = useI18n();
  const [rememberMe, setRememberMe] = useState(false);
  const isAuthInModal = useIsAuthInModalOpened();
  const { register, registerPage, deposit } = useGeneralRoutes();
  const cookieCountry = getCookie(COOKIES_KEYS.COUNTRY_ID, '');
  const [captchaRetryCount, setCaptchaRetryCount] = useState(0);
  const [showReCaptchaSection, setShowReCaptchaSection] = useState(false);
  const fastLoginGlobalErrorMessage = getSessionStorageValue(
    'fastLoginError',
    ''
  );
  const { username: fastLoginUserName = '', password: fastLoginPassword = '' } =
    getSessionStorageValue('loginFormData', {});

  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.LOGIN);
  const { close: closeModal } = useAuthorizationModal();
  const { isDesktop } = useDeviceStore();

  const { bTag: { affiliateId } = {} } = useUserSettings(['bTag']);

  useEffect(() => {
    setRememberMe(getLocalStorageValue(LOCAL_STORAGE_KEYS.REMEMBER_ME, false));
  }, [rememberMe]);

  const formMethods = useFormMethods({
    defaultValues: {
      email: fastLoginUserName,
      password: fastLoginPassword,
      captcha: ''
    }
  });

  const {
    postConversionType,
    reCaptchaConfig = {},
    authConfig
  } = useOtherSettings();
  const { reCaptchaRegexErrors = [] } = reCaptchaConfig;

  const { setError } = formMethods;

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
    buttonClassName = '',
    forgotPassClassName = '',
    registerClassName = '',
    rememberMeClassName = '',
    snippetClassName = ''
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
          setCaptchaRetryCount((state) => state + 1);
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

  const { from: locationFrom, redirectUrl, popup } = useURLParams();

  const onSuccess = useCallback(({ userId }) => {
    onStepSuccess?.();
    logPostConversionTracking(LOG_ACTIONS.POST_LOGIN, postConversionType);
    logAction(LOG_ACTIONS.LOGIN, {
      userId,
      location: locationFrom || '',
      label: 'email',
      affiliate_id: affiliateId
    });

    closeModal(true);
  }, []);

  const options = getDeviceInfoOptions();

  const { login, isLoading } = useLogin({
    onSuccess,
    onError,
    loadCaptchaToken,
    options,
    shouldSetLocalStorageLoginValue: true
  });

  const submit = useCallback(
    (obj) => {
      const { email: username, password, captcha, reCaptchaToken } = obj;
      const reCaptchaParams = reCaptchaHeaders(
        reCaptchaToken,
        RECAPTCHA_PLACE.LOGIN,
        RECAPTCHA_VERSION.V2
      );
      const newCredentials = {
        username,
        password,
        captcha,
        reCaptchaParams,
        showReCaptchaSection
      };

      login(newCredentials);
    },
    [login, showReCaptchaSection]
  );

  const checkRememberMe = useCallback(() => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.REMEMBER_ME, !rememberMe);
    setRememberMe(!rememberMe);
  }, [rememberMe]);

  const onAuthViaSocialSuccessHandler = useCallback(
    (response) => {
      const { newReg } = response || {};

      login({
        showReCaptchaSection: false,
        nextPage: response?.newReg ? deposit : undefined,
        withAutoLogin: false
      });

      if (newReg) {
        logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
          promoCode: 'no code',
          location: locationFrom || '',
          language,
          affiliate_id: affiliateId
        });
      }
    },
    [deposit, language, locationFrom, login]
  );

  const onAuthViaSocialErrorHandler = useCallback(
    (error) => {
      if (error?.errorCode === 'pds_1815') {
        setFormErrors({
          errors: [
            {
              key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
              error: true,
              message: t('web.login.socialmedia.emailrequired')
            }
          ],
          setError
        });
      } else if (error?.data) {
        const { blockCode, mainAccountEmail } = error.data;

        const blockErrorMessage = blockCode
          ? getBlockErrorMessage({
              blockCode,
              mainAccountEmail,
              t
            })
          : undefined;

        setFormErrors({
          errors: structuringErrors(
            { ...error, error: 'yes' },
            'accountingMessages.',
            blockErrorMessage
          ),
          setError
        });
      } else {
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
      }

      logAction(LOG_ACTIONS.LOGIN_FAILED, { error: 'Social login error' });
    },
    [setError, t]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      inputType: usernameType === 'email' ? 'email' : 'text',
      'data-role': 'login-page-login-input',
      name: 'email',
      placeholder: usernamePlaceholder,
      required: usernameNativeRequired,
      isOnChangeValidation: true,
      size,
      iconLeft: <Icon name="icons/general/item/email" />,
      variant: 'compact',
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
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      'data-role': 'login-page-password-input',
      name: 'password',
      iconLeft: <Icon name="icons/general/item/lock" />,
      variant: 'compact',
      passIconSize: 's',
      placeholder: passwordPlaceholder,
      required: passwordNativeRequired,
      classNames: {
        wrapperClassName: styles.passwordInputWrapper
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
      count: captchaRetryCount,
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
    size: isDesktop ? 'l' : 'xl'
  });

  if (authConfig?.isAuthViaSocialsEnabled) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.AUTH_VIA_SOCIAL,
      'data-role': 'login-via-social',
      authType: AUTH_VIA_SOCIAL_AUTH_TYPES.SIGN_IN,
      onSuccess: onAuthViaSocialSuccessHandler,
      onError: onAuthViaSocialErrorHandler,
      country: cookieCountry || defaultCountryCode,
      language,
      timezone
    });
  }

  if (showRegisterSection) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.REGISTER,
      linkText: t('login.helpers.register'),
      text: t('login.helpers.noAccount'),
      linkReplace: true,
      to:
        isAuthInModal || popup === 'profile-menu'
          ? `${register}?from=login-page${
              redirectUrl
                ? `&redirectUrl=${encodeURIComponent(redirectUrl)}`
                : ''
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
    <>
      {Boolean(snippetId) && (
        <HTMLSnippet className={`${snippetClassName}`} snippetId={snippetId} />
      )}
      <MobileTitle title={t('login.title')} className={styles.mobileTitle} />
      <FormBuilder
        components={componentsList}
        formMethods={formMethods}
        formProps={{ isLoading }}
        componentsMap={loginDataComponentsMap}
        onSubmit={submit}
        wrapperClassName={formClassName}
      />
    </>
  );
};

export default Welcome;
