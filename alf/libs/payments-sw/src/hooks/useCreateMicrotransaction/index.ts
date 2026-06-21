import { useCallback, useState } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { asyncAttempt, COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useAddSearchParams, useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { putCVVToCache } from '../../api/bankCard';
import { cardVerification } from '../../api/microtransactions';
import { MICROTRANSACTION_STATUS } from '../../constants/microtransactions';
import { RedirectMethods } from '../../constants/redirectMethods';
import { paymentsActions, STORE_PROPS, usePaymentsStore } from '../../store';
import { ApiError } from '../../types/apiError';
import { formatErrorMessage } from '../../utils';
import { useAddCard } from '../useAddCard';

const { SET_DEPOSIT_RESULT } = paymentsActions;

export interface CardData {
  cardNumber: string;
  expiryDate: string;
  description: string;
  cvv: string;
}

type UseCreateMicrotransactionParams = {
  fetchCards: () => Promise<void>;
};

export const useCreateMicrotransaction = ({
  fetchCards
}: UseCreateMicrotransactionParams) => {
  const [isLoading, setIsLoading] = useState(false);

  const addSearchParams = useAddSearchParams();
  const activeServiceId = usePaymentsStore(STORE_PROPS.ACTIVE_SERVICE_ID);

  const accountingId = useUserStore('partnerId');

  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();
  const { addCard } = useAddCard();
  const { depositResult } = useGeneralRoutes();
  const { replace } = useHistory();

  const createMicrotransaction = useCallback(
    async (cardData: CardData) => {
      setIsLoading(true);
      try {
        const ssid = getCookie(COOKIES_KEYS.PHPSESSID, null);

        const [error, addCardResult] = await asyncAttempt(addCard, cardData);

        if (error) {
          const { message } = error;
          errorNotification(t(message));
          return;
        }

        if (addCardResult && activeServiceId) {
          const { cardHash, userId, id } = addCardResult;

          await putCVVToCache({
            cardHash,
            userId,
            accountingId,
            cvv: cardData.cvv,
            ssid
          });

          const [cardVerificationError, cardVerificationResult] =
            await asyncAttempt(cardVerification, {
              cardHash,
              userId,
              tokenId: id,
              serviceId: activeServiceId
            });

          if (cardVerificationError) {
            errorNotification(t('web.balance.verification.completion.failure'));
            return;
          }

          if (
            cardVerificationResult.redirectMethod ===
            RedirectMethods.RedirectNone
          ) {
            await fetchCards();

            addSearchParams({
              microtransaction_status: MICROTRANSACTION_STATUS.SUCCESS
            });
            successNotification(
              t('web.balance.verification.completion.success')
            );

            return;
          }

          SET_DEPOSIT_RESULT(cardVerificationResult);

          replace(depositResult);
        }
      } catch (e) {
        const { errorCode } = e as ApiError;
        errorNotification(t(formatErrorMessage(errorCode)));
      } finally {
        setIsLoading(false);
      }
    },
    [
      accountingId,
      addCard,
      addSearchParams,
      depositResult,
      errorNotification,
      fetchCards,
      replace,
      successNotification,
      t
    ]
  );

  return { isLoading, createMicrotransaction };
};
