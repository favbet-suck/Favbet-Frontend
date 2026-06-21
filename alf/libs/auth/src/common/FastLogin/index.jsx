import { useCallback, useContext, useEffect, useState } from 'react';
import { Link } from '@alf/uikit';
import { ACTION_LOCATIONS, LOG_ACTIONS, logAction } from '@namespace/analytics';
import { PageContext, useGeneralRoutes } from '@namespace/cms';
import { FORM_COMPONENTS_TYPES, FormBuilder } from '@namespace/forms';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useLogin, useLoginSuccessRedirectLink } from '@namespace/user';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { RECAPTCHA_PLACE, RECAPTCHA_VERSION } from '../../constants';
import { useReCaptcha } from '../../hooks/useReCaptcha';
import { reCaptchaHeaders } from '../../hooks/useReCaptcha/utils/reCaptchaHeaders';

import styles from './index.module.css';

const LinkTo = ({ text, link, color }) => (
  <Link
    to={link}
    Component={LocalizedLink}
    color={color}
    className={styles.link}
    decoration="underline"
    size="s"
  >
    {text}
  </Link>
);

const FastLogin = () => {
  const { page } = useContext(PageContext);
  const { pageConfig = {} } = page;
  const { headerColorScheme } = pageConfig;
  const headerSecondary = headerColorScheme === 'secondary';
  const { t } = useI18n();
  const {
    forgotPassword,
    register,
    login: loginRedirectLink
  } = useGeneralRoutes();
  const { push } = useHistory();
  const [credentials, setCredentials] = useState(null);
  const successRedirectLink = useLoginSuccessRedirectLink({
    isFastLogin: true
  });
  const { userInfoLoaded } = useUserInfoLoaded();
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.LOGIN);
  const onSuccess = useCallback(
    ({ userId }) => {
      logAction(LOG_ACTIONS.LOGIN, {
        userId,
        location: ACTION_LOCATIONS.HEADER_FAST_LOGIN
      });
      if (successRedirectLink) {
        return push(successRedirectLink);
      }
      return null;
    },
    [push, successRedirectLink]
  );

  const onError = useCallback(
    (loginError, loginFormData) => {
      if (loginFormData) {
        setSessionStorageValue('loginFormData', {
          ...loginFormData,
          fastLoginErrorCode: loginError
        });
        setSessionStorageValue(
          'fastLoginError',
          t(`login.error.${loginError}`)
        );
        push(loginRedirectLink);
      }
    },
    [push, loginRedirectLink, t]
  );

  const { login, success, error, setError } = useLogin({
    onSuccess,
    onError,
    loadCaptchaToken
  });

  useEffect(() => {
    if (!success && error) {
      setError(null);
      onError(error, credentials);
    }
  }, [success, credentials, error, setError, onError]);

  const submit = useCallback(
    ({ email: username, password, reCaptchaToken }) => {
      if (!username || !password) {
        setSessionStorageValue('loginFormData', { username, password });
        push(loginRedirectLink);
        return;
      }
      const reCaptchaParams = reCaptchaHeaders(
        reCaptchaToken,
        RECAPTCHA_PLACE.LOGIN,
        RECAPTCHA_VERSION.V2
      );
      const newCredentials = {
        username,
        password,
        reCaptchaParams,
        nextPage: successRedirectLink,
        withAmplitudeAnalytics: true
      };
      setCredentials({ ...newCredentials });
      login(newCredentials);
      setSessionStorageValue(SESSION_STORAGE_KEYS.IS_FAST_LOGGED_IN, true);
    },
    [
      login,
      successRedirectLink,
      loginRedirectLink,
      setCredentials,
      push,
      setSessionStorageValue
    ]
  );

  if (!userInfoLoaded) {
    return null;
  }

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      name: 'fastLogin',
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
          name: 'email',
          label: (
            <LinkTo
              link={`${register}?from=${ACTION_LOCATIONS.HEADER_DESKTOP}`}
              color={headerSecondary ? 'header_txt_1' : 'accent_color_5'}
              text={t('login.helpers.register')}
            />
          ),
          placeholder: 'login.input.emailPlaceholder',
          classNames: {
            inputClassName: styles.input,
            labelClassName: styles.emailLabel,
            wrapperClassName: styles.inputWrapper
          },
          size: 's'
        },
        {
          type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
          name: 'password',
          label: (
            <LinkTo
              link={forgotPassword}
              text={t('login.helpers.forgotPassword')}
              color="header_txt_1"
              align="right"
            />
          ),
          placeholder: 'login.input.passwordPlaceholder',
          classNames: {
            inputClassName: styles.input,
            labelClassName: styles.passwordLabel,
            wrapperClassName: styles.inputWrapper
          },
          rulesList: [],
          size: 's'
        },
        {
          type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
          value: 'login.btn.submit',
          classNames: {
            className: styles.submit
          },
          size: 's'
        }
      ]
    }
  ];

  return (
    <FormBuilder
      components={componentsList}
      formConfig={{
        defaultValues: {
          email: '',
          password: ''
        }
      }}
      onSubmit={submit}
      wrapperClassName={styles.wrapper}
    />
  );
};

export default FastLogin;
