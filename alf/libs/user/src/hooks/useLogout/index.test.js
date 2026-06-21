import { renderHook } from '@testing-library/react';
import {
  removeLocalStorageItem,
  setLocalStorageValue
} from '@namespace/helpers';
import { userActions } from '../../store';
import { useLogout } from './index';

const { FETCH_LOGOUT } = jest.mocked(userActions);

FETCH_LOGOUT.mockImplementation(() => Promise.resolve());

jest.mock('@namespace/chats', () => ({
  useSupport: jest.fn(() => ({ logout: jest.fn(() => Promise.resolve()) }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

jest.mock('@namespace/helpers', () => ({
  setLocalStorageValue: jest.fn(),
  removeLocalStorageItem: jest.fn(),
  getLocalStorageValue: jest.fn().mockReturnValue(''),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    HAS_BEEN_LOGGED_IN: 'HAS_BEEN_LOGGED_IN',
    MULTIBETSLIP_NUMBER_KEY: 'MULTIBETSLIP_NUMBER_KEY',
    MULTIBETSLIP_NONEMPTY_KEY: 'MULTIBETSLIP_NONEMPTY_KEY',
    NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE:
      'NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  SEGMENT_FIELDS: {},
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

describe('useLogout', () => {
  // beforeEach(() => {
  //   FETCH_LOGOUT.mockImplementation(() => Promise.resolve());
  // });

  it('should call FETCH_LOGOUT', async () => {
    const onSuccess = jest.fn();
    const { result } = renderHook(() => useLogout(onSuccess));
    const { logout } = result.current;

    await logout();

    expect(removeLocalStorageItem).toHaveBeenCalled();
    expect(setLocalStorageValue).toHaveBeenCalledWith(
      'HAS_BEEN_LOGGED_IN',
      true,
      {
        expires: 365
      }
    );
  });

  it('should remove NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE key from local storage', async () => {
    const onSuccess = jest.fn();
    const { result } = renderHook(() => useLogout(onSuccess));
    const { logout } = result.current;

    await logout();

    expect(removeLocalStorageItem).toHaveBeenNthCalledWith(
      2,
      'NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE'
    );
  });
});
