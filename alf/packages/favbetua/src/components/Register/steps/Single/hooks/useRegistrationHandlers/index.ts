import { Identify } from '@amplitude/analytics-browser';
import { DateTime } from 'luxon';
import { useSetCustomABTest } from '@namespace/ab-test';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking,
  useGetAmplitude,
  useLogAmplitude
} from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory, useSearchParams } from '@namespace/router';
import { useUserSettings } from '@namespace/user/src/store';
import { useRegisterSuccessRedirectLink } from '../useRegisterSuccessRedirectLink';
import {
  Response,
  SuccessLoggingParams,
  SuccessParams,
  UseRegistrationHandlersParams
} from './types';

const shouldRedirectToEmailUpdate = (errors: Response[] = []): boolean => {
  const EMAIL_DUPLICATION_ERROR_CODE = 1599;
  const emailError = errors.find((i) => i.key === 'email');
  return emailError?.errorCode === EMAIL_DUPLICATION_ERROR_CODE;
};
const shouldRedirectToPasswordRecovery = (errors: Response[] = []): boolean => {
  const PHONE_DUPLICATION_ERROR_CODE = 1820;
  const emailError = errors.find((i) => i.key === 'phone');
  return emailError?.errorCode === PHONE_DUPLICATION_ERROR_CODE;
};

export const useRegistrationHandlers = ({
  defaultCountryCode,
  login,
  onError: onErrorParam
}: UseRegistrationHandlersParams) => {
  const { t, language } = useI18n();
  const { push } = useHistory();
  const { from: locationFrom } = useSearchParams();
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();

  const { forgotPassword } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  const { successNotification } = useNotifications();
  const otherSettings = useOtherSettings();

  const { navigateBalanceOnCompletion } = otherSettings.registration ?? {};
  const { bTag = {} } = useUserSettings(['bTag']);

  const { amplitude, isUserPropertiesEnabled } = useGetAmplitude();

  const setCustomABTest = useSetCustomABTest('ab_deposit_pop-up');

  const affiliateTimestamp = getCookie(COOKIES_KEYS.AFFILIATE_TIMESTAMP, '');

  const successLogging = ({
    fields,
    userId,
    isLogin
  }: SuccessLoggingParams) => {
    let successMessage: string;

    if (isLogin) {
      successMessage = 'web.login.notification.accountexists';
    } else if (navigateBalanceOnCompletion) {
      successMessage = 'web.registration.notification.success.inldeposit';
    } else {
      successMessage = 'web.registration.notification.success.inprofile';
    }

    logAmplitude({
      actionName: LOG_ACTIONS.REGISTRATION_FINALIZE,
      attributes: { success_registration: true }
    });

    logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
      country: fields?.country || defaultCountryCode,
      promoCode: fields?.promo || 'no code',
      location: locationFrom || '',
      userId,
      date_btag: affiliateTimestamp,
      language
    });

    logPostConversionTracking(
      LOG_ACTIONS.POST_REGISTRATION,
      otherSettings.postConversionType
    );

    successNotification(t(successMessage));

    const variantABTest = setCustomABTest();
    const currentDateTime = DateTime.now().toFormat(
      DATE_FORMATS_TYPES.MESSAGES_NEW
    );

    if (variantABTest) {
      logAction(LOG_ACTIONS.AB_TEST_DEPOSIT_POPUP, {
        userId,
        dateTime: currentDateTime,
        testGroup: variantABTest
      });
    }

    if (amplitude && isUserPropertiesEnabled) {
      const identifyEvent = new Identify();
      const { zoneId, affiliateId } = bTag;

      if (zoneId) {
        identifyEvent.set('zone_id', zoneId);
      }

      if (affiliateId) {
        identifyEvent.set('affiliate_id', affiliateId);
      }

      amplitude.identify(identifyEvent);
    }
  };

  const handleSuccess = ({
    fields,
    userId,
    isLogin
  }: SuccessParams = {}): void => {
    login({
      nextPage: successRegisterRedirectLink,
      withAutoLogin: false
    });

    successLogging({ userId, fields, isLogin });
  };

  const handleError = (errors: Response[]) => {
    if (errors[0].key === 'phoneNumber') {
      Object.assign(errors[0], { key: 'phone' });
    }

    if (shouldRedirectToEmailUpdate(errors)) {
      logAmplitude({ actionName: LOG_ACTIONS.REGISTRATION_DOUBLE_EMAIL });
      logAmplitude({
        actionName: LOG_ACTIONS.REGISTRATION_FINALIZE,
        attributes: { error_duplicate_email: true }
      });

      push(`${forgotPassword}?tab=0&value=${errors[0].value}`);

      return;
    }

    if (shouldRedirectToPasswordRecovery(errors)) {
      logAmplitude({
        actionName: LOG_ACTIONS.REGISTRATION_FINALIZE,
        attributes: { error_duplicate_phone_number: true }
      });

      push(`${forgotPassword}?tab=1&value=${errors[0].value}`);

      return;
    }

    logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error: errors });

    onErrorParam(errors);
  };

  return {
    onSuccess: handleSuccess,
    onError: handleError
  };
};
