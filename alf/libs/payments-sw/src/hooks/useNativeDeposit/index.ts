import { useCallback, useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { commandsMap, LIMIT_TYPES } from '@namespace/responsible-gambling';
import { useHistory, useSearchParams } from '@namespace/router';
import { socketSend } from '@namespace/socket';
import { getAppleSession } from '../../api/getAppleSession';
import { paymentsActions } from '../../store';
import { ErrorWithErrorCode } from '../../types/errorWithCode';
import { session } from './useApplePaySession';

const { DEPOSIT } = paymentsActions;

type OnDepositParams = Record<string, unknown> & {
  amount?: string | number;
};

const QUICK_DEPOSIT_POPUP = 'quickDeposit';

export const useNativeDeposit = ({ disableBodyAffection = false } = {}) => {
  const { successfulDeposit, unsuccessfulDeposit } = useGeneralRoutes();
  const { push } = useHistory();
  const [isApplePayModalOpen, setIsApplePayModalOpen] = useState(false);

  const { payments = {} } = useOtherSettings();
  const { transactionNotifications = {} } = payments;
  const { enabled: isTransactionNotificationsEnabled } =
    transactionNotifications;

  const searchParams = useSearchParams();
  const { popup } = searchParams;

  const checkIfUserSelfExcluded = useCallback(async () => {
    const { data } = await socketSend({
      cmd: 'do_proto_v1',
      data: {
        query: {
          [commandsMap[LIMIT_TYPES.SELF_EXCLUSION]]: {}
        }
      }
    });

    return !isEmpty(data?.[commandsMap[LIMIT_TYPES.SELF_EXCLUSION]]);
  }, []);

  const onDeposit = useCallback(
    async (data: OnDepositParams) => {
      const isQuickDepositPopup = popup === QUICK_DEPOSIT_POPUP;
      const isSelfExcludedUser = await checkIfUserSelfExcluded();

      return new Promise((resolve, reject) => {
        if (isSelfExcludedUser) {
          const error: ErrorWithErrorCode = new Error('');
          error.errorCode = 'accounting_error_1067';
          reject(error);
          return;
        }

        const onValidateMerchant = () => {
          getAppleSession()
            .then((merchantSession) =>
              session.completeMerchantValidation(merchantSession)
            )
            .catch((err) => {
              setIsApplePayModalOpen(false);
              reject(err);
            });
        };

        const onPaymentAuthorized = async (
          event = {} as ApplePayJS.ApplePayPaymentAuthorizedEvent
        ) => {
          const { payment = {} } = event;
          const { token = {} } = payment as ApplePayJS.ApplePayPayment;
          const { paymentData } = token as ApplePayJS.ApplePayPaymentToken;

          await DEPOSIT({
            ...data,
            applePayToken: paymentData
          })
            .then((response) => {
              session.completePayment({
                status: ApplePaySession.STATUS_SUCCESS
              });
              if (!isTransactionNotificationsEnabled || !isQuickDepositPopup) {
                push(successfulDeposit);
              }

              setIsApplePayModalOpen(false);
              return resolve(response);
            })
            .catch((err) => {
              const { errorCode = '404' } = err;
              session.completePayment({
                status: ApplePaySession.STATUS_FAILURE
              });
              if (!isTransactionNotificationsEnabled || !isQuickDepositPopup) {
                push(`${unsuccessfulDeposit}?code=${errorCode}`);
              }

              setIsApplePayModalOpen(false);
              return reject(err);
            });
        };

        session.onvalidatemerchant = onValidateMerchant;
        session.onpaymentauthorized = onPaymentAuthorized;
        session.oncancel = (event) => {
          console.error(event);
          setIsApplePayModalOpen(false);
          reject();
        };

        setIsApplePayModalOpen(true);
        session.begin();
      });
    },
    [
      checkIfUserSelfExcluded,
      push,
      successfulDeposit,
      isTransactionNotificationsEnabled,
      unsuccessfulDeposit,
      popup
    ]
  );

  useEffect(() => {
    // Need to disable body scroll lock if rendered for deposit popup to avoid scroll collision
    if (disableBodyAffection) {
      return undefined;
    }

    if (isApplePayModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isApplePayModalOpen, disableBodyAffection]);

  return {
    onDeposit
  };
};
