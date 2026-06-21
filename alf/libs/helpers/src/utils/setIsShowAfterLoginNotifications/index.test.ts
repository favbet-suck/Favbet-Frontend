import { LOCAL_STORAGE_KEYS } from '../../constants';
import { setLocalStorageValue } from '../storage';
import { setIsShowAfterLoginNotifications } from './index';

jest.mock('../storage', () => ({
  setLocalStorageValue: jest.fn()
}));

describe('setIsShowAfterLoginNotifications', () => {
  it('stores the value under the expected local storage key', () => {
    setIsShowAfterLoginNotifications(true);

    expect(setLocalStorageValue).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.IS_SHOW_AFTER_LOGIN_NOTIFICATIONS,
      true
    );
  });
});
