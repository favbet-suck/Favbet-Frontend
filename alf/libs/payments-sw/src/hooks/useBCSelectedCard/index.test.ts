import { useSearchParams } from 'react-router';
import { act, renderHook, waitFor } from '@testing-library/react';
import { Card } from '../../api/bankCard/types';
import { useIsRedirectedAfterMicrotransaction } from '../useIsRedirectedAfterMicrotransaction';
import { useBCSelectedCard } from './index';

jest.mock('react-router', () => ({
  useSearchParams: jest.fn()
}));

jest.mock('../useIsRedirectedAfterMicrotransaction', () => ({
  useIsRedirectedAfterMicrotransaction: jest.fn()
}));

describe('useBCSelectedCard hook', () => {
  let setSearchParamsMock: jest.Mock;

  beforeEach(() => {
    setSearchParamsMock = jest.fn();
    (useSearchParams as jest.Mock).mockReturnValue([
      new URLSearchParams(),
      setSearchParamsMock
    ]);
    (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
      isRedirectedAfterMicrotransaction: false
    });
  });

  const cardList = [
    {
      cardHash: 'test hash 1',
      cardHolderName: 'test user 1',
      cardMask: '510093******5187',
      cardStatus: 34,
      description: 'Description 1',
      expMonth: '01',
      expYear: '2028',
      partnerId: 69,
      status: {
        docRequested: false,
        isBlockedByClient: false,
        isBlockedByRisk: false,
        isFirstDeposit: false,
        isFirstPayout: false,
        isNew: true,
        isVerified: false,
        isAddedOnPayout: false
      },
      type: 'pan',
      hasNtf: false
    } as Card,
    {
      cardHash: 'test hash 2',
      cardHolderName: 'test user 2',
      cardMask: '406788******3212',
      cardStatus: 1,
      description: 'Description 2',
      expMonth: '02',
      expYear: '2028',
      partnerId: 69,
      status: {
        docRequested: false,
        isBlockedByClient: false,
        isBlockedByRisk: false,
        isFirstDeposit: false,
        isFirstPayout: false,
        isNew: true,
        isVerified: false,
        isAddedOnPayout: true
      },
      type: 'pan',
      hasNtf: false
    } as Card
  ];

  it('should set the first card as the selected card when cards are loaded', () => {
    const { result } = renderHook(() => useBCSelectedCard(true, cardList));

    expect(result.current.selectedCard).toEqual(cardList[0]);
  });

  it('should not set the selected card if cards are not loaded', () => {
    const { result } = renderHook(() => useBCSelectedCard(false, cardList));

    expect(result.current.selectedCard).toBeNull();
  });

  it('should not set the selected card if cardList is empty', () => {
    const emptyCardList: Card[] = [];
    const { result } = renderHook(() => useBCSelectedCard(true, emptyCardList));

    expect(result.current.selectedCard).toBeNull();
  });

  it('should not set the selected card if cardList is null', () => {
    const { result } = renderHook(() => useBCSelectedCard(true, null));

    expect(result.current.selectedCard).toBeNull();
  });

  it('should not set the selected card if cardList is null and cards are not loaded', () => {
    const { result } = renderHook(() => useBCSelectedCard(false, null));

    expect(result.current.selectedCard).toBeNull();
  });

  it('should update the selected card when setSelectedCard is called', () => {
    const { result } = renderHook(() => useBCSelectedCard(true, cardList));

    act(() => {
      result.current.setSelectedCard(cardList[1]);
    });

    expect(result.current.selectedCard).toEqual(cardList[1]);
  });

  it('should set the first card with isAddedOnPayout status as selected if redirected after microtransaction', () => {
    (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
      isRedirectedAfterMicrotransaction: true,
      microtransactionStatus: 'success'
    });

    const { result } = renderHook(() => useBCSelectedCard(true, cardList));

    expect(result.current.selectedCard).toEqual(cardList[1]);
  });

  it('should delete microtransaction_status param when redirected', () => {
    const deleteMock = jest.fn();
    const searchParamsMock = {
      delete: deleteMock
    } as unknown as URLSearchParams;

    (useSearchParams as jest.Mock).mockReturnValue([
      searchParamsMock,
      setSearchParamsMock
    ]);
    (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
      isRedirectedAfterMicrotransaction: true,
      microtransactionStatus: 'success'
    });

    renderHook(() => useBCSelectedCard(true, cardList));

    expect(deleteMock).toHaveBeenCalledWith('microtransaction_status');
  });

  it('should set the first card with isAddedOnPayout status as the selected card when redirected after microtransaction', () => {
    (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValueOnce({
      isRedirectedAfterMicrotransaction: false
    });

    const { result, rerender } = renderHook(() =>
      useBCSelectedCard(true, cardList)
    );

    expect(result.current.selectedCard).toEqual(cardList[0]);

    (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValueOnce({
      isRedirectedAfterMicrotransaction: true,
      microtransactionStatus: 'success'
    });

    rerender();

    expect(result.current.selectedCard).toEqual(cardList[cardList.length - 1]);
  });

  it('should reset selected card to first card when cardList is updated', async () => {
    const { result, rerender } = renderHook(
      ({ isLoaded, cards }) => useBCSelectedCard(isLoaded, cards),
      { initialProps: { isLoaded: true, cards: cardList } }
    );

    const { setSelectedCard } = result.current;

    act(() => {
      setSelectedCard(cardList[1]);
    });

    expect(result.current.selectedCard).toEqual(cardList[1]);

    const newCardList: Card[] = [
      ...cardList,
      {
        cardHash: 'test hash 3',
        cardHolderName: 'test user 3',
        cardMask: '406788******3212',
        cardStatus: 1,
        description: 'Description 3',
        expMonth: '02',
        expYear: '2028',
        partnerId: 69,
        status: {
          docRequested: false,
          isBlockedByClient: false,
          isBlockedByRisk: false,
          isFirstDeposit: false,
          isFirstPayout: false,
          isNew: true,
          isVerified: false
        },
        type: 'pan',
        hasNtf: false
      } as Card
    ];

    rerender({ isLoaded: true, cards: newCardList });

    await waitFor(() => {
      expect(result.current.selectedCard).toEqual(newCardList[0]);
    });
  });
});
