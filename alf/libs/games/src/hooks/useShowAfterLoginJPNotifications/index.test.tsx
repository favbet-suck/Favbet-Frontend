import { render } from '@testing-library/react';
import * as helpers from '@namespace/helpers';
import { useShowInHouseJpWinNotificationAfterLogin } from '../useShowInHouseJpWinNotificationAfterLogin';
import { useShowAfterLoginJPNotifications } from '.';

jest.mock('../useShowInHouseJpWinNotificationAfterLogin', () => ({
  useShowInHouseJpWinNotificationAfterLogin: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(),
  setIsShowAfterLoginNotifications: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    IS_SHOW_AFTER_LOGIN_NOTIFICATIONS: 'IS_SHOW_AFTER_LOGIN_NOTIFICATIONS'
  }
}));

const TestComponent = () => {
  useShowAfterLoginJPNotifications();
  return null;
};

describe('useShowAfterLoginJPNotifications', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls setIsShowAfterLoginNotifications(false) if logic is completed', () => {
    (helpers.getLocalStorageValue as jest.Mock).mockReturnValue(true);
    (useShowInHouseJpWinNotificationAfterLogin as jest.Mock).mockReturnValue(
      true
    );

    render(<TestComponent />);

    expect(helpers.setIsShowAfterLoginNotifications).toHaveBeenCalledWith(
      false
    );
  });

  it('does NOT call setIsShowAfterLoginNotifications if logic not completed', () => {
    (helpers.getLocalStorageValue as jest.Mock).mockReturnValue(true);
    (useShowInHouseJpWinNotificationAfterLogin as jest.Mock).mockReturnValue(
      false
    );

    render(<TestComponent />);

    expect(helpers.setIsShowAfterLoginNotifications).not.toHaveBeenCalled();
  });
});
