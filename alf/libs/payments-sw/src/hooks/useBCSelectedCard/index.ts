import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Card } from '../../api/bankCard/types';
import { MICROTRANSACTION_STATUS } from '../../constants/microtransactions';
import { useIsRedirectedAfterMicrotransaction } from '../useIsRedirectedAfterMicrotransaction';

export const useBCSelectedCard = (
  isCardsLoaded: boolean,
  cardList: Card[] | null
) => {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const { isRedirectedAfterMicrotransaction, microtransactionStatus } =
    useIsRedirectedAfterMicrotransaction();

  const setInitialCardItem = useCallback(() => {
    let cardIndex = 0;
    if (
      isRedirectedAfterMicrotransaction &&
      microtransactionStatus === MICROTRANSACTION_STATUS.SUCCESS &&
      cardList
    ) {
      const foundIndex = cardList?.findIndex(
        (card) => card.status.isAddedOnPayout
      );
      cardIndex = foundIndex > -1 ? foundIndex : 0;
    }
    const initialItem =
      isCardsLoaded && cardList?.length && cardList.at(cardIndex);
    if (initialItem) {
      setSelectedCard(initialItem);

      if (isRedirectedAfterMicrotransaction) {
        searchParams.delete('microtransaction_status');
        setSearchParams(searchParams);
      }
    }
  }, [
    cardList,
    isCardsLoaded,
    isRedirectedAfterMicrotransaction,
    microtransactionStatus,
    searchParams,
    setSearchParams
  ]);

  useEffect(() => {
    if (isRedirectedAfterMicrotransaction) {
      return;
    }

    // Once cardList loaded or updated it should set first item as an active card
    setInitialCardItem();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardList, isCardsLoaded]);

  useEffect(() => {
    if (isRedirectedAfterMicrotransaction && isCardsLoaded) {
      setInitialCardItem();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRedirectedAfterMicrotransaction, isCardsLoaded]);

  return {
    selectedCard,
    setSelectedCard
  };
};
