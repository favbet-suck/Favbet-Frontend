import { useCallback, useEffect, useRef } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { MICROTRANSACTION_STATUS } from '../../constants/microtransactions';
import { TransactionStatus } from '../../types/common';
import { useIsRedirectedAfterMicrotransaction } from '../useIsRedirectedAfterMicrotransaction';
import {
  TRANSACTION_STATUS,
  TRANSACTION_TYPES
} from '../useTransactionStatusHandler';

const SUCCESS_MESSAGE = 'web.balance.verification.completion.success';
const FAILURE_MESSAGE = 'web.balance.verification.completion.failure';
const PENDING_MESSAGE = 'web.balance.verification.completion.pending';

export const useMicrotransactionStatusHandler = () => {
  const { t } = useI18n();
  const { successNotification, errorNotification, infoNotification } =
    useNotifications();

  const { isRedirectedAfterMicrotransaction, microtransactionStatus } =
    useIsRedirectedAfterMicrotransaction();

  const { payments } = useOtherSettings();
  const { microtransactionNotifications } = payments ?? {};
  const { enabled = false, pendingNotificationDelay = 5 } =
    microtransactionNotifications ?? {};

  const timeoutId = useRef<ReturnType<typeof setTimeout>>(undefined);

  const clearTimer = useCallback(() => {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current);
      timeoutId.current = undefined;
    }
  }, []);

  const showSuccess = useCallback(() => {
    successNotification(t(SUCCESS_MESSAGE));
  }, [successNotification, t]);

  const showFailure = useCallback(() => {
    errorNotification(t(FAILURE_MESSAGE));
  }, [errorNotification, t]);

  const showPending = useCallback(() => {
    infoNotification(t(PENDING_MESSAGE));
  }, [infoNotification, t]);

  const schedulePending = useCallback(() => {
    clearTimer();
    if (!enabled) {
      showPending();
      return;
    }
    timeoutId.current = setTimeout(() => {
      showPending();
    }, pendingNotificationDelay * 1000);
  }, [clearTimer, enabled, pendingNotificationDelay, showPending]);

  const isSuccessRedirect =
    isRedirectedAfterMicrotransaction &&
    microtransactionStatus === MICROTRANSACTION_STATUS.SUCCESS;

  const isPendingRedirect =
    isRedirectedAfterMicrotransaction &&
    microtransactionStatus === MICROTRANSACTION_STATUS.PENDING;

  const isFailureRedirect =
    isRedirectedAfterMicrotransaction &&
    microtransactionStatus === MICROTRANSACTION_STATUS.UNSUCCESS;

  const microtransactionStatusHandler = useCallback(
    ({ data }: { data: TransactionStatus }) => {
      const { type, status } = data;

      if (type !== TRANSACTION_TYPES.CARD_VERIFY || !enabled) {
        return;
      }

      clearTimer();

      if (status === TRANSACTION_STATUS.COMPLETED) {
        showSuccess();
        return;
      }

      if (status === TRANSACTION_STATUS.PENDING) {
        schedulePending();
        return;
      }

      if (status === TRANSACTION_STATUS.CANCELED) {
        showFailure();
      }
    },
    [enabled, clearTimer, showSuccess, schedulePending, showFailure]
  );

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  useEffect(() => {
    if (isSuccessRedirect) {
      showSuccess();
      return;
    }

    if (isFailureRedirect) {
      showFailure();
      return;
    }

    if (isPendingRedirect) {
      schedulePending();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccessRedirect, isFailureRedirect, isPendingRedirect]);

  return { microtransactionStatusHandler };
};
