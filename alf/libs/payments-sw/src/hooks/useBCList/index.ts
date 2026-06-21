import { useCallback, useEffect, useState } from 'react';
import { isNull } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { asyncAttempt } from '@namespace/helpers';
import { getAllCards } from '../../api/bankCard';
import { Card } from '../../api/bankCard/types';
import { getBankCardTokens } from '../../api/getBankCardTokens';
import { PAN_TYPE } from '../../constants';
import { findCardStatus, withdrawAllowed } from '../../utils';
import { usePaymentMode } from '../usePaymentMode';

type FindCardParams = {
  cardNumber?: string;
  cvv?: string;
};

type UseBCListParams = {
  userId: number;
  partnerId: number;
  isWithdraw?: boolean;
};

const INTENT = {
  WITHDRAWAL: 'withdrawal',
  DEPOSIT: 'deposit'
};

export const useBCList = ({
  userId,
  partnerId,
  isWithdraw
}: UseBCListParams) => {
  const [cardList, setCardList] = useState<Card[] | null>(null);
  const [isCardsLoading, setIsCardsLoading] = useState(false);

  const { isPaymentMethodMode } = usePaymentMode();

  const findCard = useCallback(
    (card: FindCardParams) =>
      cardList?.find(({ cardHash, cardNumber }) =>
        cardHash
          ? cardHash === card?.cardNumber
          : cardNumber === card?.cardNumber
      ),
    [cardList]
  );

  const fetchCards = useCallback(async () => {
    let cards: Card[] = [];
    setIsCardsLoading(true);

    let error: Error | null = null;
    let response: Card[] = [];

    if (isPaymentMethodMode) {
      const [getBankCardTokensError, getBankCardTokensResponse = []] =
        await asyncAttempt(getBankCardTokens, {
          userIds: [userId],
          accountingId: partnerId
        });
      error = getBankCardTokensError;
      response = getBankCardTokensResponse;
    } else {
      const [getAllCardsError, getAllCardsResponse] = await asyncAttempt(
        getAllCards,
        { userId, intent: isWithdraw ? INTENT.WITHDRAWAL : INTENT.DEPOSIT }
      );
      error = getAllCardsError;
      response = getAllCardsResponse?.response || [];
    }

    if (error) {
      logAction(LOG_ACTIONS.PANKEEPER_GET_ALL_PANS_FAILED, {
        error
      });
      console.error(error);
      setIsCardsLoading(false);
      return setCardList(cards);
    }

    if (response) {
      const processedResponse = response.map((item: Card) => {
        const { type: cardType, status, cardStatus } = item;
        let processedItem = {
          ...item,
          hasNtf: status.docRequested
        };
        if (cardType === PAN_TYPE.WALLET && !cardStatus) {
          processedItem = {
            ...processedItem,
            cardStatus: findCardStatus(status)
          };
        }
        return processedItem;
      });
      cards = isWithdraw
        ? processedResponse.filter(({ cardStatus }) =>
            withdrawAllowed(cardStatus)
          )
        : processedResponse;
    }

    setIsCardsLoading(false);
    return setCardList(cards);
  }, [isPaymentMethodMode, isWithdraw, userId, partnerId]);

  useEffect(() => {
    if (isNull(cardList) && !isCardsLoading) {
      fetchCards();
    }
  }, [cardList, fetchCards, isCardsLoading]);

  return {
    cardList,
    findCard,
    fetchCards,
    setCardList,
    isCardsLoaded: !isNull(cardList) && !isCardsLoading
  };
};
