import { useCallback, useEffect, useState } from 'react';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking,
  useLogAmplitude
} from '@namespace/analytics';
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
  COOKIES_KEYS,
  getCookie,
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  removeSessionStorageItem,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import {
  parseBTagParam,
  useLogin,
  useLoginSuccessRedirectLink
} from '@namespace/user';
import { LicenseSection } from '../../../../common/LicenseSection';
import { RECAPTCHA_PLACE, RECAPTCHA_VERSION } from '../../../../constants';
import { useIdentifierComponentLegacy } from '../../../../hooks/useIdentifierComponent';
import { useLoginType } from '../../../../hooks/useLoginType';
import { useReCaptcha } from '../../../../hooks/useReCaptcha';
import { reCaptchaHeaders } from '../../../../hooks/useReCaptcha/utils/reCaptchaHeaders';
import { LoginTypeRadio } from '../../../LoginTypeRadio';
import {
  LOGIN_DATA_COMPONENTS_TYPE,
  loginDataComponentsMap
} from './constants';

import styles from './index.module.css';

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
  isOpenFromPopup,
  forgotPasswordProps = {},
  haveAnAccountLinkColor,
  haveAnAccountLinkBreed,
  haveAnAccountLinkDecoration
}) => {
  const { t } = useI18n();
  const [rememberMe, setRememberMe] = useState(false);
  const logAmplitude = useLogAmplitude();
  const { register } = useGeneralRoutes();
  const formData = useStepperCtxStore('formData');
  const { email: username, password, captcha } = formData;
  const [captchaRetryCount, setCaptchaRetryCount] = useState(0);
  const [showReCaptchaSection, setShowReCaptchaSection] = useState(false);
  const fastLoginGlobalErrorMessage = getSessionStorageValue(
    'fastLoginError',
    ''
  );
  const loginBTagCookie = getCookie(COOKIES_KEYS.LOGIN_BTAG, '');
  const { affiliateId } = parseBTagParam(loginBTagCookie);
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.LOGIN);

  const {
    username: fastLoginUserName = '',
    password: fastLoginPassword = '',
    fastLoginErrorCode = ''
  } = getSessionStorageValue('loginFormData', {});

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
    loginWithPhoneNumber
  } = useOtherSettings();

  const { reCaptchaRegexErrors = [] } = reCaptchaConfig;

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
    showCaptchaSection = false,
    showLicenseSection = false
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
    rememberMeClassName = '',
    snippetClassName = '',
    haveAnAccountClassName = '',
    haveAnAccountTitleClassName = ''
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

  useEffect(() => {
    if (
      fastLoginErrorCode &&
      reCaptchaRegexErrors?.includes(`accounting_error_${fastLoginErrorCode}`)
    ) {
      setShowReCaptchaSection(true);
    }
  }, [reCaptchaRegexErrors, fastLoginErrorCode]);

  const onError = useCallback(
    (errorCode, errors, credentials) => {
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
          logAmplitude({
            actionName: LOG_ACTIONS.LOGIN_FINALIZE,
            attributes: {
              login_result: 'failed',
              email: credentials.username,
              ...(affiliateId && { login_aff_id: affiliateId })
            }
          });
        }
      }
    },
    [onExternalError, setError, showCaptchaSection, reCaptchaRegexErrors]
  );

  const { from: locationFrom } = useSearchParams();

  const onSuccess = ({ userId }) => {
    onStepSuccess?.();
    logPostConversionTracking(LOG_ACTIONS.POST_LOGIN, postConversionType);
    logAction(LOG_ACTIONS.LOGIN, {
      userId,
      location: locationFrom || ''
    });
  };

  const { login, isLoading } = useLogin({
    onSuccess,
    onError,
    loadCaptchaToken
  });
  const successRedirectLink = useLoginSuccessRedirectLink();
  const firstComponent = useIdentifierComponentLegacy({
    usernameType,
    loginWithPhoneNumber,
    usernameLabel,
    usernamePlaceholder,
    usernameRequired,
    usernameNativeRequired,
    usernameClassName,
    usernameWrapperClassName,
    size,
    phoneComponentWrapperClassName: styles.phoneInputWrapper,
    inputClassName,
    inputLabelClassName,
    inputWrapperClassName,
    rememberMe,
    loginType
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

      // eslint-disable-next-line no-shadow
      const username = loginType === 'phone' ? phone.number : email;

      const newCredentials = {
        type: loginType,
        username,
        password,
        captcha,
        reCaptchaParams,
        showReCaptchaSection,
        nextPage: !isOpenFromPopup && successRedirectLink,
        withAmplitudeAnalytics: true
      };
      login(newCredentials);
    },
    [
      isOpenFromPopup,
      login,
      showReCaptchaSection,
      successRedirectLink,
      loginType
    ]
  );

  const checkRememberMe = useCallback(() => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.REMEMBER_ME, !rememberMe);
    setRememberMe(!rememberMe);
  }, [rememberMe]);

  const passwordFieldLabel =
    loginType === 'phone' ? t('web.login.phone.input.password') : passwordLabel;

  const passwordFieldPlaceholder =
    loginType === 'phone'
      ? t('web.login.phone.input.passwordplaceholder')
      : passwordPlaceholder;

  const componentsList = [
    firstComponent,
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      'data-role': 'login-page-password-input',
      name: 'password',
      label: passwordFieldLabel,
      placeholder: passwordFieldPlaceholder,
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
      ...forgotPasswordProps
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
      className: buttonClassName
    },
    size: 'xl',
    isNextButton: true
  });

  if (showRegisterSection) {
    componentsList.push({
      type: LOGIN_DATA_COMPONENTS_TYPE.REGISTER,
      linkText: t('login.helpers.register'),
      text: t('login.helpers.noAccount'),
      to: `${register}?from=login-page`,
      analyticAction: () => {
        logAmplitude({
          actionName: LOG_ACTIONS.REGISTRATION_OPEN,
          attributes: { entry_point: isOpenFromPopup ? 'menu' : 'login' }
        });
      },
      classNames: {
        registerClassName,
        haveAnAccountClassName,
        haveAnAccountTitleClassName
      },
      linkColor: haveAnAccountLinkColor,
      linkBreed: haveAnAccountLinkBreed,
      linkDecoration: haveAnAccountLinkDecoration
    });
  }

  return (
    <>
      {Boolean(snippetId) && (
        <HTMLSnippet className={`${snippetClassName}`} snippetId={snippetId} />
      )}

      {loginWithPhoneNumber?.isEnabled && (
        <LoginTypeRadio
          type={loginType}
          onChange={onLoginTypeChange}
          isOpenFromPopup={isOpenFromPopup}
        />
      )}

      <FormBuilder
        components={componentsList}
        formMethods={formMethods}
        formProps={{ isLoading }}
        componentsMap={loginDataComponentsMap}
        onSubmit={submit}
        wrapperClassName={formClassName}
      />

      {showLicenseSection && <LicenseSection />}
    </>
  );
};

export default Welcome;
