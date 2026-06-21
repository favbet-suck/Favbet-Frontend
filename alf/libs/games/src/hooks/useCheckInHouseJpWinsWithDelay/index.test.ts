import { renderHook } from '@testing-library/react';
import { useGetInHouseJackpotSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { USER_ROLES } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { inHouseJackpotsActions } from '../../jackpotsStore';
import { useCheckInHouseJpWinsWithDelay } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely'),
  getLocalStorageValue: jest.fn(),
  setLocalStorageValue: jest.fn(),
  getCountryIdFromCookie: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    CASINO_JP_WIN_LAST_CHECKED: 'CASINO_JP_WIN_LAST_CHECKED',
    USER_SEGMENTS_FILTER: 'USER_SEGMENTS_FILTER'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  getSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  COLOR_SCHEME_DARK: 'dark',
  COEF_TYPE_DECIMAL: 'decimal'
}));

jest.mock('@namespace/segments', () => ({
  SEGMENT_FIELDS: {
    BALANCE_FROM: 'BALANCE_FROM',
    BALANCE_TO: 'BALANCE_TO'
  }
}));

jest.mock('../../jackpotsStore', () => ({
  inHouseJackpotsActions: {
    FETCH_IN_HOUSE_JACKPOT_WINS: jest.fn()
  }
}));

jest.mock('@namespace/cms', () => ({
  useGetInHouseJackpotSettings: jest.fn()
}));

const mockedGetLocalStorageValue = getLocalStorageValue as jest.Mock;
const mockedSetLocalStorageValue = setLocalStorageValue as jest.Mock;
const mockedUseGetInHouseJackpotSettings =
  useGetInHouseJackpotSettings as jest.Mock;
const mockedFetchInHouseJackpotWins =
  inHouseJackpotsActions.FETCH_IN_HOUSE_JACKPOT_WINS as jest.Mock;

describe('useCheckInHouseJpWinsWithDelay', () => {
  beforeEach(() => {
    useUserStore.setState({ role: USER_ROLES.USER });

    mockedUseGetInHouseJackpotSettings.mockReturnValue({
      winNotification: {
        isShowOnCasino: true,
        casinoShowDelayMinutes: 30
      }
    });
  });

  it('calls FETCH_IN_HOUSE_JACKPOT_WINS if delay passed & conditions are met', () => {
    mockedGetLocalStorageValue.mockReturnValue(0);

    renderHook(() => useCheckInHouseJpWinsWithDelay(true));

    expect(mockedFetchInHouseJackpotWins).toHaveBeenCalledTimes(1);
    expect(mockedSetLocalStorageValue).toHaveBeenCalledTimes(1);
    expect(mockedSetLocalStorageValue).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.CASINO_JP_WIN_LAST_CHECKED,
      expect.any(Number)
    );
  });

  it('does NOT call FETCH_IN_HOUSE_JACKPOT_WINS if user is NOT logged in', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });

    renderHook(() => useCheckInHouseJpWinsWithDelay(true));

    expect(mockedFetchInHouseJackpotWins).not.toHaveBeenCalled();
    expect(mockedSetLocalStorageValue).not.toHaveBeenCalled();
  });

  it('does NOT call FETCH_IN_HOUSE_JACKPOT_WINS if showInhouseJackpot = false', () => {
    renderHook(() => useCheckInHouseJpWinsWithDelay(false));

    expect(mockedFetchInHouseJackpotWins).not.toHaveBeenCalled();
    expect(mockedSetLocalStorageValue).not.toHaveBeenCalled();
  });

  it('does NOT call FETCH_IN_HOUSE_JACKPOT_WINS if delay time has NOT passed', () => {
    mockedGetLocalStorageValue.mockReturnValue(Date.now() - 10_000);

    renderHook(() => useCheckInHouseJpWinsWithDelay(true));

    expect(mockedFetchInHouseJackpotWins).not.toHaveBeenCalled();
    expect(mockedSetLocalStorageValue).not.toHaveBeenCalled();
  });

  it('does NOT call FETCH_IN_HOUSE_JACKPOT_WINS if winNotification.isShowOnCasino is false', () => {
    mockedUseGetInHouseJackpotSettings.mockReturnValue({
      winNotification: {
        isShowOnCasino: false,
        casinoShowDelayMinutes: 30
      }
    });

    mockedGetLocalStorageValue.mockReturnValue(0);

    renderHook(() => useCheckInHouseJpWinsWithDelay(true));

    expect(mockedFetchInHouseJackpotWins).not.toHaveBeenCalled();
    expect(mockedSetLocalStorageValue).not.toHaveBeenCalled();
  });
});
