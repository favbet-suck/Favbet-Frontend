import { useCallback, useEffect, useRef, useState } from 'react';
import { useFetchABTests } from '@namespace/ab-test';
import {
  LOG_ACTIONS,
  logAction,
  useGetAmplitude,
  useLogAmplitude
} from '@namespace/analytics';
import {
  useCookieManagementEnabled,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { structuringErrors } from '@namespace/forms';
import {
  COOKIES_KEYS,
  deleteCriticalMessageStorage,
  getCookie,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  SESSION_STORAGE_KEYS,
  setCookie,
  setIsShowAfterLoginNotifications,
  setLocalStorageValue,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useAccountStatuses, useIsLoggedIn, userActions } from '../../store';
import { normalizeAccountStatuses } from '../../utils/normalizeAccountStatuses';
import { parseBTagParam } from '../../utils/parseBTagParam';
import { useUserFetch } from './hooks/useUserFetch';
import { getCustomErrorMessage } from './utils/getCustomErrorMessage';
import { getRGLimitsRedirectUrl } from './getRGLimitsRedirectUrl';

const { FETCH_LOGIN } = userActions;

export const useLogin = ({
  onSuccess = () => {},
  onError = () => {},
  loadCaptchaToken = () => {},
  fromPath,
  shouldSetLocalStorageLoginValue,
  options
} = {}) => {
  const { t, f } = useI18n();
  const logAmplitude = useLogAmplitude();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const {
    isNeedSetupLimits,
    isPassportInVerification,
    isPassportVerifiedByRisk,
    isAdditionalInformationRequired,
    blockedEmailDomain
  } = useAccountStatuses();

  const nextPageCached = useRef();
  const { push } = useHistory();
  const cookieManagementEnabled = useCookieManagementEnabled();
  const {
    cookieManagement,
    showLogOnTimer = false,
    isNeedSetupDepositLimitCheck = false,
    userSettings = {},
    amplitude: amplitudeSettings,
    isLastLoginMethodRemembered = false
  } = useOtherSettings();
  const { isMandatoryLimitPageRequiresUserVerification = false } = userSettings;
  const { mandatoryLimit, profileDocuments, changeBlockedEmail, deposit } =
    useGeneralRoutes();
  const { disableSendingAffiliateCookies = false } = cookieManagement || {};
  const affiliateInSessionStorage = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.AFFILIATE_COOKIES
  );
  const affiliateParams =
    cookieManagementEnabled &&
    !disableSendingAffiliateCookies &&
    affiliateInSessionStorage
      ? affiliateInSessionStorage
      : null;
  const isLoggedIn = useIsLoggedIn();
  const loginBTagCookie = getCookie(COOKIES_KEYS.LOGIN_BTAG, '');
  const { affiliateId } = parseBTagParam(loginBTagCookie);
  const userFetch = useUserFetch({ onSuccess });
  const { amplitude } = useGetAmplitude(amplitudeSettings);
  const fetchABTest = useFetchABTests();

  useEffect(() => {
    if (isLoggedIn && isNeedSetupDepositLimitCheck && !blockedEmailDomain) {
      const redirectUrl = getRGLimitsRedirectUrl({
        isAdditionalInformationRequired,
        isMandatoryLimitPageRequiresUserVerification,
        isNeedSetupLimits,
        isPassportInVerification,
        isPassportVerifiedByRisk,
        mandatoryLimit,
        nextPageCached,
        profileDocuments,
        deposit
      });

      push(redirectUrl);
    }
  }, [
    isNeedSetupLimits,
    isNeedSetupDepositLimitCheck,
    mandatoryLimit,
    profileDocuments,
    push,
    isLoggedIn,
    fromPath,
    isPassportInVerification,
    isPassportVerifiedByRisk,
    isAdditionalInformationRequired,
    isMandatoryLimitPageRequiresUserVerification,
    onSuccess,
    deposit,
    blockedEmailDomain
  ]);

  const login = useCallback(
    (credentials) => {
      setError(null);
      onError(null);
      if (credentials !== null) {
        const {
          username,
          password,
          captcha,
          showReCaptchaSection,
          reCaptchaParams,
          nextPage,
          withAutoLogin = true,
          withAmplitudeAnalytics = false,
          type = 'email'
        } = credentials;

        (async () => {
          setIsLoading(true);
          try {
            setSessionStorageValue(
              SESSION_STORAGE_KEYS.SHOW_PRIVACY_POLICY_BANNER,
              false
            );

            if (withAutoLogin) {
              const reCaptchaData = showReCaptchaSection
                ? reCaptchaParams
                : await loadCaptchaToken();
              await FETCH_LOGIN({
                type,
                username,
                password,
                captcha,
                affiliateParams,
                reCaptchaData,
                options
              });
            }

            const userDataResponse = await userFetch.fetch();
            const { account } = userDataResponse;

            fetchABTest();

            if (amplitude && withAmplitudeAnalytics && account?.id) {
              amplitude.setUserId(account?.id);
              logAmplitude({
                actionName: LOG_ACTIONS.LOGIN_FINALIZE,
                attributes: {
                  login_result: 'successful',
                  email: account.email,
                  ...(affiliateId && { login_aff_id: affiliateId })
                }
              });
            }

            const { blockedEmailDomain: isEmailDomainBlocked } =
              normalizeAccountStatuses(account.accountStatus);

            if (shouldSetLocalStorageLoginValue) {
              setLocalStorageValue(
                LOCAL_STORAGE_KEYS.USER_PREVIOUSLY_WAS_LOGGED_IN_MARKER,
                true,
                {
                  // set expiration time 5 yrs accrording to the CCP-379
                  expires: new Date().getTime() + 5 * 365 * 24 * 60 * 60 * 1000
                }
              );
            }

            if (isLastLoginMethodRemembered) {
              setLocalStorageValue(
                LOCAL_STORAGE_KEYS.LAST_LOGIN_METHOD_TYPE,
                type
              );
            }

            deleteCriticalMessageStorage();
            if (showLogOnTimer && !getCookie(COOKIES_KEYS.LOG_ON)) {
              setCookie(COOKIES_KEYS.LOG_ON, f.getDateTime().toMillis(), {
                expires: 30
              });
            }
            setLocalStorageValue(
              LOCAL_STORAGE_KEYS.IS_DISPLAY_ONBOARDING_POPUP,
              true
            );
            setLocalStorageValue(
              LOCAL_STORAGE_KEYS.LAST_LOGIN_TIMESTAMP,
              f.getDateTime().toMillis()
            );

            setIsShowAfterLoginNotifications(true);

            nextPageCached.current = nextPage;
            if (isEmailDomainBlocked) {
              push(changeBlockedEmail);
              setSuccess(false);
              return;
            }

            if (!isNeedSetupDepositLimitCheck && nextPage) {
              push(nextPage);
            }
            setSuccess(false);
          } catch (e) {
            console.error(e);
            if (!e.errorCode) {
              if (nextPage) {
                push(nextPage);
              }
              logAction(LOG_ACTIONS.LOGIN_RELOAD);
              // important! needed at least for bug with different sessions in socket
              window.location.reload();
            } else {
              const customErrorMessage = getCustomErrorMessage(e, t);

              onError(
                e.errorCode,
                structuringErrors(e, 'accountingMessages.', customErrorMessage),
                credentials
              );

              setError(e.errorCode);
              setSuccess(false);
            }
          }
          setIsLoading(false);
        })();
      }
    },
    [onError, onSuccess, push]
  );

  return {
    login,
    success,
    error,
    setError,
    setSuccess,
    isLoading
  };
};
