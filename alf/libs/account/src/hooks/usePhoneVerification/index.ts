import { useCallback, useEffect, useMemo, useState } from 'react';
import { isString } from 'lodash-es';
import { checkPhoneAdvanced } from '@alf/validators';
import { useOtherSettings } from '@namespace/cms';
import { asyncAttempt, getDurationFromMillis } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { userActions } from '@namespace/user/src/store';
import {
  BLOCK_PHONE_VERIFICATION,
  ERROR_TYPES,
  PHONE_VERIFICATION_ERRORS
} from '../../constants';
import useCountdown from '../useCountdown';
import { errorPredicates } from './utils/errorsPredicate';

type FormatErrorArg = {
  code?: string | { rest_time?: number; reason?: string };
  message?: string;
};

type VerificationData = {
  verificationTime?: number;
  error?: { reason?: string | { rest_time?: number; reason?: string } };
  locked?: {
    restTime?: number;
    reason?: { reason?: string } | null;
  } | null;
  sessionId?: string;
};

const formatError = ({ code, message }: FormatErrorArg) => {
  const errorData = isString(code) ? { reason: code } : code;
  return (errorData as { reason?: unknown })?.reason
    ? errorData
    : { reason: message };
};
const { PHONE_VERIFY, PHONE_CONFIRM } = userActions;

export { errorPredicates };

const usePhoneVerification = () => {
  const { f } = useI18n();
  const [verificationData, setVerificationData] = useState<VerificationData>(
    {}
  );
  const { verificationTime = 0, error = {}, locked = {} } = verificationData;
  const [isVerifying, setIsVerifying] = useState(false);
  const { time: verifyTime, isCompleted: isVerifyTimeout } =
    useCountdown(verificationTime);
  const { time: lockedTime, isCompleted: isLockTimeout } = useCountdown(
    locked?.restTime
  );
  const { errorNotification, successNotification } = useNotifications();
  const { showPhoneVerificationNotification = false } = useOtherSettings();
  const { t } = useI18n();

  const isLocked = useMemo(
    () =>
      Boolean(lockedTime) ||
      BLOCK_PHONE_VERIFICATION.includes(error?.reason as string),
    [error, lockedTime]
  );

  const isConfirmCodeLocked = locked?.reason?.reason === 'confirm_code_locked';

  const isVerificationTimeout = useMemo(
    () => error?.reason === PHONE_VERIFICATION_ERRORS.VERIFICATION_TIMEOUT,
    [error]
  );

  useEffect(() => {
    if (isLockTimeout) {
      setVerificationData({});
      setIsVerifying(false);
    }
  }, [isLockTimeout]);

  const cancel = useCallback(() => {
    setVerificationData({});
    setIsVerifying(false);
  }, [setVerificationData, setIsVerifying]);

  const handleError = useCallback(
    (e: FormatErrorArg, type: string) => {
      const parsedError = formatError(e);

      if (
        errorPredicates.isNumberDuplicateError(
          parsedError as { reason?: string | { rest_time?: number } }
        )
      ) {
        errorNotification(t('web.phoneVerification.phone.error.duplicate'));
        return;
      }

      if (
        errorPredicates.isVerificationLockedError(
          parsedError as { reason?: string | { rest_time?: number } }
        )
      ) {
        const restTime =
          (f.getDateTime() as unknown as { ts: number }).ts +
          (parsedError as unknown as { reason: { rest_time: number } }).reason
            .rest_time *
            1000;

        setVerificationData((prevState) => ({
          ...prevState,
          locked: { ...(parsedError as object), restTime }
        }));

        if (showPhoneVerificationNotification) {
          const timeToEnd = getDurationFromMillis(
            restTime - (f.getDateTime() as unknown as { ts: number }).ts > 0
              ? restTime - (f.getDateTime() as unknown as { ts: number }).ts
              : 0,
            'hh:mm:ss'
          );
          errorNotification(
            t(
              'web.phoneVerification.notification.dailyLimit',
              timeToEnd.split(':')
            )
          );
        }

        return;
      }

      setVerificationData((prevState) => ({
        ...prevState,
        error: { ...parsedError, type }
      }));
    },
    [errorNotification, f, showPhoneVerificationNotification, t]
  );

  const verify = useCallback(
    async (
      { phoneNumber }: { phoneNumber: string },
      options: { shouldSkipPhonecheck?: boolean } = {}
    ) => {
      if (!options.shouldSkipPhonecheck) {
        const [, checkPhoneResponse] = await asyncAttempt(
          checkPhoneAdvanced,
          phoneNumber
        );

        if (
          errorPredicates.isNumberWrongFormat(
            checkPhoneResponse as { errorCode: string }
          )
        ) {
          errorNotification(t('accountingmessages.accounting_error_02'));
          throw checkPhoneResponse;
        }
      }

      return PHONE_VERIFY({ phoneNumber })
        .then(
          (response: {
            data: { phoneVerificationTtl: number } & Record<string, unknown>;
          }) => {
            const { data } = response;
            const { phoneVerificationTtl } = data;
            setVerificationData({
              verificationTime:
                (f.getDateTime() as unknown as { ts: number }).ts +
                phoneVerificationTtl * 1000,
              ...data
            });
            setIsVerifying(true);
            if (showPhoneVerificationNotification) {
              successNotification(
                t('web.phoneVerification.notification.sentVerificationCode')
              );
            }

            return response;
          }
        )
        .catch((e = {}) => {
          handleError(e, ERROR_TYPES.VERIFY);
          throw e;
        });
    },
    [
      errorNotification,
      t,
      f,
      showPhoneVerificationNotification,
      successNotification,
      handleError
    ]
  );

  const confirm = useCallback(
    (
      { code, phone }: { code: string; phone: string },
      afterConfirmCallback?: () => void
    ) =>
      PHONE_CONFIRM({
        confirmCode: code,
        sessionId: verificationData.sessionId,
        phone
      })
        .then(() => {
          if (showPhoneVerificationNotification) {
            successNotification(
              t('web.phoneVerification.notification.verificationSuccess')
            );
          }
          cancel();
          if (afterConfirmCallback) {
            afterConfirmCallback();
          }
        })
        .catch((e = {}) => {
          handleError(e, ERROR_TYPES.CONFIRM);
          throw e;
        }),
    [
      verificationData.sessionId,
      showPhoneVerificationNotification,
      cancel,
      successNotification,
      t,
      handleError
    ]
  );

  useEffect(() => {
    if (verifyTime) {
      setIsVerifying(true);
    }
  }, [verifyTime]);

  useEffect(() => {
    if (isVerifyTimeout) {
      handleError(
        { code: PHONE_VERIFICATION_ERRORS.VERIFICATION_TIMEOUT },
        ERROR_TYPES.CONFIRM
      );
      setVerificationData((prevState) => ({
        ...prevState,
        verificationTime: 0
      }));
    }
  }, [handleError, isVerifyTimeout]);

  return {
    verify,
    confirm,
    cancel,
    verificationData,
    isVerificationTimeout,
    isVerifying,
    isLocked,
    isLockTimeout,
    verifyTime,
    lockedTime,
    isConfirmCodeLocked
  };
};

export default usePhoneVerification;
