import { act, renderHook } from '@testing-library/react';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useUserStore } from '@namespace/user/src/store';
import { putCVVToCache } from '../../api/putCVVToCache';
import { savePan } from '../../api/savePan';
import { getExpMonthYear } from '../../utils';
import { usePanKeeper } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  setLocalStorageValue: jest.fn(),
  getLocalStorageValue: jest.fn(),
  getCookie: jest.fn(),
  isPWA: jest.fn(),
  detectBrowser: jest.fn(() => 'Chrome')
}));

let mockT;

jest.mock('@namespace/i18n', () => {
  mockT = jest.fn();
  return {
    useI18n: jest.fn().mockReturnValue({
      t: mockT
    })
  };
});

jest.mock('../../api/savePan', () => ({
  savePan: jest
    .fn()
    .mockImplementation(() =>
      Promise.resolve({ response: { cardHash: 'cardHash', cardStatus: 1 } })
    )
}));

jest.mock('../../api/putCVVToCache', () => ({
  putCVVToCache: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

jest.mock('../../api/updateExpDate', () => ({
  updateExpDate: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

jest.mock('../../api/getAllPans', () => ({
  getAllPans: jest
    .fn()
    .mockImplementation(() => Promise.resolve([{ cardHash: 'cardHash' }]))
}));

jest.mock('../../api/deletePan', () => ({
  deletePan: jest.fn().mockImplementation(() => Promise.resolve(''))
}));

jest.mock('../../utils', () => ({
  getExpDate: jest.fn(),
  getExpMonthYear: jest.fn((value) => value)
}));

jest.mock('@namespace/payments-sw', () => ({
  usePaymentsStore: jest.fn().mockReturnValue(10040),
  STORE_PROPS: {}
}));

const userId = 1368059;
const cardHash = 'cardHash';

describe('usePanKeeper', () => {
  beforeEach(() => {
    useUserStore.setState({ id: 1368059, partnerId: 1 });
  });

  it('setActiveCard: should use localStorage for saving card', () => {
    const { result } = renderHook(() =>
      usePanKeeper({
        userId
      })
    );
    const card = {
      cardHash
    };
    const { setActiveCard } = result.current;
    setActiveCard(card);
    expect(setLocalStorageValue).toHaveBeenCalledTimes(1);
    expect(setLocalStorageValue).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.CARD_HASH_KEY,
      cardHash
    );
  });

  it('getCardHash: should save card', async () => {
    const initialPanKeeperType = 'add';
    const { result } = renderHook(() =>
      usePanKeeper({
        userId,
        initialPanKeeperType
      })
    );
    const { getCardHash } = result.current;
    const { cardHash: hash } = await getCardHash();
    expect(savePan).toHaveBeenCalledTimes(1);
    expect(getExpMonthYear).toHaveBeenCalledTimes(1);
    expect(putCVVToCache).toHaveBeenCalledTimes(1);
    expect(hash).toBe(cardHash);
    await act(() => Promise.resolve());
  });

  it('getCardHash: should return cardHash property (pankeeperType = withdraw)', async () => {
    const initialPanKeeperType = 'withdraw';
    const { result } = renderHook(() =>
      usePanKeeper({
        userId,
        initialPanKeeperType
      })
    );
    const { getCardHash } = result.current;
    const data = await getCardHash();
    expect(data).toHaveProperty('cardHash');
    await act(() => Promise.resolve());
  });

  it('getCardHash: should return cardHash property (pankeeperType = deposit)', async () => {
    const initialPanKeeperType = 'deposit';
    const { result } = renderHook(() =>
      usePanKeeper({
        userId,
        initialPanKeeperType
      })
    );
    const { getCardHash } = result.current;
    const data = await getCardHash();
    expect(data).toHaveProperty('cardHash');
    await act(() => Promise.resolve());
  });
});
