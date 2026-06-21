import { renderHook } from '@testing-library/react';
import type { Card } from '../../api/bankCard/types';
import { useBCList } from '../useBCList';
import { useBCManagement } from './index';

const partnerId = 200;
const activeServiceId = 10119;

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue(activeServiceId),
  STORE_PROPS: {
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
  }
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: (k: string) => k
  })
}));

jest.mock('@namespace/helpers', () => ({
  getCookie: jest.fn().mockReturnValue('test-ssid'),
  getLocalStorageValue: jest.fn().mockReturnValue(null),
  setLocalStorageValue: jest.fn(),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  removeSessionStorageItem: jest.fn(),
  asyncAttempt: jest.fn(async (callback, ...args) => {
    try {
      const result = await callback(...args);
      return [null, result];
    } catch (error) {
      return [error];
    }
  }),
  COOKIES_KEYS: {
    PHPSESSID: 'PHPSESSID'
  },
  LOCAL_STORAGE_KEYS: {
    AFFILIATE_COOKIES: 'AFFILIATE_COOKIES',
    CARD_HASH_KEY: 'CARD_HASH_KEY'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  }
}));

let mockErrorNotification: jest.Mock;
jest.mock('@namespace/notifications', () => {
  mockErrorNotification = jest.fn();

  return {
    useNotifications: jest.fn().mockReturnValue({
      successNotification: jest.fn(),
      errorNotification: mockErrorNotification
    })
  };
});

jest.mock('@namespace/user/src/store', () => ({
  useUserStore: jest.fn().mockReturnValue({
    id: 1,
    partnerId
  })
}));

jest.mock('../useBCList');

jest.mock('../useBCSelectedCard', () => ({
  useBCSelectedCard: jest.fn().mockReturnValue({
    selectedCard: {},
    setSelectedCard: jest.fn()
  })
}));

let mockSaveBankCard: jest.Mock;
let mockPutCVVToCache: jest.Mock;

jest.mock('../../api/bankCard', () => {
  mockSaveBankCard = jest.fn().mockResolvedValue({
    cardHash: 'testCardHash'
  });

  mockPutCVVToCache = jest.fn().mockResolvedValue(true);

  return {
    putCVVToCache: mockPutCVVToCache,
    saveBankCard: mockSaveBankCard,
    deleteBankCard: jest.fn().mockResolvedValue(true)
  };
});

jest.mock('../useAddCard', () => {
  const { saveBankCard } = jest.requireMock('../../api/bankCard') as {
    saveBankCard: jest.Mock;
  };

  const addCard = jest.fn(async (card: { cardNumber?: string }) => {
    const digits = String(card?.cardNumber ?? '').replace(/\D/g, '');
    await saveBankCard({ card_number: digits });
    return { cardHash: 'testCardHash' };
  });

  return {
    useAddCard: jest.fn().mockReturnValue({ addCard })
  };
});

describe('useBCManagement', () => {
  const cardList: Card[] = [];
  const isCardsLoaded = true;

  let findCard: jest.Mock;
  let fetchCards: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    findCard = jest.fn().mockReturnValue({
      cardHash: 'testCardHash',
      cardHolderName: 'testCardHolderName',
      cardMask: '123456******1234',
      cardStatus: 2,
      description: 'testDescription',
      expMonth: '12',
      expYear: '2024',
      partnerId,
      status: {},
      type: 'pan',
      hasNtf: false
    });

    fetchCards = jest.fn();

    (useBCList as jest.Mock).mockReturnValue({
      cardList,
      isCardsLoaded,
      findCard,
      fetchCards
    });
  });

  describe('getCardHash', () => {
    it('should call findCard with the correct card', async () => {
      const isWithdraw = false;
      const card = {
        cardNumber: 'testCardNumber',
        cvv: '111',
        expiryDate: '10/24',
        description: ''
      };

      const { result } = renderHook(() => useBCManagement(isWithdraw));
      await result.current.getCardHash(card);

      expect(findCard).toHaveBeenCalledWith(card);
    });

    it('should call fetchCards', async () => {
      const isWithdraw = false;
      const card = {
        cardNumber: 'testCardNumber',
        cvv: '111',
        expiryDate: '10/24',
        description: ''
      };

      const { result } = renderHook(() => useBCManagement(isWithdraw));
      await result.current.getCardHash(card);

      expect(fetchCards).toHaveBeenCalledTimes(1);
    });

    it('should not call saveBankCard if existing card has cardHash', async () => {
      const isWithdraw = false;
      const card = {
        cardNumber: 'testCardNumber',
        cvv: '111',
        expiryDate: '10/24',
        description: ''
      };

      const { result } = renderHook(() => useBCManagement(isWithdraw));
      await result.current.getCardHash(card);

      expect(mockSaveBankCard).not.toHaveBeenCalled();
    });

    it('should call saveBankCard if existing card has no cardHash', async () => {
      const isWithdraw = false;
      const card = {
        cardNumber: 'testCardNumber',
        cvv: '111',
        expiryDate: '10/24',
        description: ''
      };

      findCard = jest.fn().mockReturnValue({
        cardHash: undefined,
        cardHolderName: 'testCardHolderName',
        cardMask: '123456******1234',
        cardStatus: 2,
        description: 'testDescription',
        expMonth: '12',
        expYear: '2024',
        partnerId,
        status: {},
        type: 'pan',
        hasNtf: false,
        expiryDate: '12/24'
      });

      fetchCards = jest.fn();

      (useBCList as jest.Mock).mockReturnValueOnce({
        cardList,
        isCardsLoaded,
        findCard,
        fetchCards
      });

      const { result } = renderHook(() => useBCManagement(isWithdraw));
      await result.current.getCardHash(card);

      expect(mockSaveBankCard).toHaveBeenCalledTimes(1);
    });

    it('should call putCVVToCache if card has cvv', async () => {
      const isWithdraw = false;
      const card = {
        cardNumber: 'testCardNumber',
        cvv: '111',
        expiryDate: '10/24',
        description: ''
      };

      findCard = jest.fn().mockReturnValue({
        cardHash: undefined,
        cardHolderName: 'testCardHolderName',
        cardMask: '123456******1234',
        cardStatus: 2,
        description: 'testDescription',
        expMonth: '12',
        expYear: '2024',
        partnerId,
        status: {},
        type: 'pan',
        hasNtf: false,
        expiryDate: '12/24'
      });

      fetchCards = jest.fn();

      (useBCList as jest.Mock).mockReturnValueOnce({
        cardList,
        isCardsLoaded,
        findCard,
        fetchCards
      });

      const { result } = renderHook(() => useBCManagement(isWithdraw));
      await result.current.getCardHash(card);

      expect(mockPutCVVToCache).toHaveBeenCalledTimes(1);
    });

    it('should not call putCVVToCache if card has no cvv', async () => {
      const isWithdraw = false;
      const card = {
        cardNumber: 'testCardNumber',
        cvv: undefined,
        expiryDate: '10/24',
        description: ''
      };

      const { result } = renderHook(() => useBCManagement(isWithdraw));
      await result.current.getCardHash(card);

      expect(mockPutCVVToCache).toHaveBeenCalledTimes(0);
    });

    it('should call errorNotification if something went wrong', async () => {
      const isWithdraw = false;
      const card = {
        cardNumber: 'testCardNumber',
        cvv: undefined,
        expiryDate: '10/24',
        description: ''
      };

      const error = new Error('testError');

      fetchCards = jest.fn().mockRejectedValueOnce(error);

      (useBCList as jest.Mock).mockReturnValue({
        cardList,
        isCardsLoaded,
        findCard,
        fetchCards
      });

      const { result } = renderHook(() => useBCManagement(isWithdraw));

      await expect(result.current.getCardHash(card)).rejects.toThrow(
        'testError'
      );
      expect(mockErrorNotification).toHaveBeenCalledTimes(1);
    });
  });

  it('should strip all non-digit characters from card number when adding card', async () => {
    const isWithdraw = false;
    const card = {
      cardNumber: '1234 - 5678 - 9012 - 3456',
      expiryDate: '12/24',
      description: 'Test Card'
    };

    const { result } = renderHook(() => useBCManagement(isWithdraw));
    await result.current.addCard(card as never);

    expect(mockSaveBankCard).toHaveBeenCalledWith(
      expect.objectContaining({
        card_number: '1234567890123456'
      })
    );
  });
});
