import { useCallback } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { saveBankCard } from '../../api/bankCard';
import { STORE_PROPS, usePaymentsStore } from '../../store';
import { getExtPaySysErrorMsg } from '../../utils';

interface Card {
  cardNumber: string;
  expiryDate: string;
  description: string;
  cardHolderName?: string;
}

export const useAddCard = () => {
  const { errorNotification } = useNotifications();
  const activeServiceId = usePaymentsStore(STORE_PROPS.ACTIVE_SERVICE_ID);
  const { t } = useI18n();

  const addCard = useCallback(
    async (card: Card) => {
      const { cardNumber, expiryDate, description, cardHolderName } = card;
      const [month, year] = expiryDate.split('/');
      const expYear = year.length === 2 ? `20${year}` : year;
      const [error, result] = await asyncAttempt(saveBankCard, {
        card_number: cardNumber.replace(/[^\d]/g, ''),
        service_id: activeServiceId as number,
        exp_month: month,
        exp_year: expYear,
        description,
        card_holder_name: cardHolderName
      });

      if (error) {
        const { errorCode } = error;
        const errorMsg = getExtPaySysErrorMsg(errorCode);
        errorNotification(t(errorMsg));
        logAction(LOG_ACTIONS.PANKEEPER_ADD_CARD_FAILED, {
          error: errorMsg
        });
        throw new Error(errorMsg);
      }
      logAction(LOG_ACTIONS.PANKEEPER_ADD_CARD_SUCCESS);

      return result;
    },
    [activeServiceId, errorNotification, t]
  );

  return { addCard };
};
