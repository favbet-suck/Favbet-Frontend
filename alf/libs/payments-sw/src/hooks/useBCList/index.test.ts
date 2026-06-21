import { act, renderHook, waitFor } from '@testing-library/react';
import { getAllCards } from '../../api/bankCard';
import { Card } from '../../api/bankCard/types';
import { getBankCardTokens } from '../../api/getBankCardTokens';
import { findCardStatus } from '../../utils';
import { usePaymentMode } from '../usePaymentMode';
import { useBCList } from './index';

jest.mock('@namespace/analytics', () => ({
  ...jest.requireActual('@namespace/analytics'),
  logAction: jest.fn()
}));

jest.mock('../../api/bankCard', () => ({
  getAllCards: jest.fn()
}));

jest.mock('../../api/getBankCardTokens', () => ({
  getBankCardTokens: jest.fn()
}));

jest.mock('../usePaymentMode', () => ({
  usePaymentMode: jest.fn()
}));

jest.mock('../../utils', () => ({
  findCardStatus: jest.fn(() => 34)
}));

describe('useBCList', () => {
  const userId = 1;
  const partnerId = 2;

  beforeEach(() => {
    (usePaymentMode as jest.Mock).mockReturnValue({
      isPaymentMethodMode: false
    });
    jest.clearAllMocks();
  });

  it('should find a card by card number', async () => {
    const isWithdraw = false;
    const cardList = [
      { cardNumber: '1234', cardHash: null },
      { cardNumber: '5678', cardHash: 'hash1234' }
    ] as Card[];
    const expected = { cardNumber: '1234', cardHash: null };

    const { result } = renderHook(() =>
      useBCList({ userId, partnerId, isWithdraw })
    );

    act(() => {
      result.current.setCardList(cardList);
    });

    const foundCard = result.current.findCard({
      cardNumber: '1234'
    });

    expect(foundCard).toEqual(expected);
  });

  it('should find a card by card hash', async () => {
    const isWithdraw = false;
    const cardList = [
      { cardNumber: '1234', cardHash: null },
      { cardNumber: '5678', cardHash: 'hash1234' }
    ] as Card[];
    const expected = { cardNumber: '5678', cardHash: 'hash1234' };

    const { result } = renderHook(() =>
      useBCList({
        userId,
        isWithdraw,
        partnerId
      })
    );

    act(() => {
      result.current.setCardList(cardList);
    });

    const foundCard = result.current.findCard({ cardNumber: 'hash1234' });

    expect(foundCard).toEqual(expected);
  });

  it('should call getAllCards with correct userId on initial render when not in payment method mode', async () => {
    const isWithdraw = false;
    const cardList: Card[] = [];
    const mockResponse = {
      response: cardList
    };
    (getAllCards as jest.Mock).mockResolvedValue(mockResponse);

    const { result, rerender } = renderHook(() =>
      useBCList({ userId, partnerId, isWithdraw })
    );

    await waitFor(() => result.current.isCardsLoaded);

    rerender();

    expect(getAllCards).toHaveBeenCalledWith({ userId, intent: 'deposit' });
    expect(getBankCardTokens).not.toHaveBeenCalled();
  });

  it('should set isCardsLoaded to true once the card list has been loaded', async () => {
    const isWithdraw = false;
    const cardList: Card[] = [];
    const mockResponse = {
      response: cardList
    };
    (getAllCards as jest.Mock).mockResolvedValue(mockResponse);

    const { result, rerender } = renderHook(() =>
      useBCList({ userId, partnerId, isWithdraw })
    );

    await waitFor(() => result.current.isCardsLoaded);

    rerender();

    expect(result.current.isCardsLoaded).toBeTruthy();
  });

  it('should fetch and set card list on initial render with processed response', async () => {
    const isWithdraw = false;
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
          docRequested: true,
          isBlockedByClient: false,
          isBlockedByRisk: false,
          isFirstDeposit: false,
          isFirstPayout: false,
          isNew: true,
          isVerified: false
        },
        type: 'pan'
      }
    ];
    const mockResponse = {
      response: cardList
    };
    (getAllCards as jest.Mock).mockResolvedValue(mockResponse);

    const { result, rerender } = renderHook(() =>
      useBCList({ userId, partnerId, isWithdraw })
    );

    await waitFor(() => result.current.isCardsLoaded);

    rerender();

    expect(result.current.cardList).toEqual([
      {
        ...cardList[0],
        hasNtf: true
      }
    ]);
  });

  it('should call getBankCardTokens when in payment method mode', async () => {
    (usePaymentMode as jest.Mock).mockReturnValue({
      isPaymentMethodMode: true
    });
    const isWithdraw = false;
    const cardList: Card[] = [];
    (getBankCardTokens as jest.Mock).mockResolvedValue(cardList);

    const { result, rerender } = renderHook(() =>
      useBCList({ userId, partnerId, isWithdraw })
    );

    await waitFor(() => result.current.isCardsLoaded);

    rerender();

    expect(getBankCardTokens).toHaveBeenCalledWith({
      userIds: [userId],
      accountingId: partnerId
    });
    expect(getAllCards).not.toHaveBeenCalled();
  });

  it('should process wallet type cards and set cardStatus using findCardStatus', async () => {
    const isWithdraw = false;
    (findCardStatus as jest.Mock).mockReturnValue(42);
    const cardList = [
      {
        cardHash: 'test hash 1',
        cardHolderName: 'test user 1',
        cardMask: '510093******5187',
        cardStatus: undefined,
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
          isVerified: false
        },
        type: 'wallet'
      }
    ];
    const mockResponse = {
      response: cardList
    };
    (getAllCards as jest.Mock).mockResolvedValue(mockResponse);

    const { result, rerender } = renderHook(() =>
      useBCList({ userId, partnerId, isWithdraw })
    );

    await waitFor(() => result.current.isCardsLoaded);

    rerender();

    expect(findCardStatus).toHaveBeenCalledWith(cardList[0].status);
    expect(result.current.cardList?.[0].cardStatus).toBe(42);
  });
});
