import { useContext } from 'react';
import { render } from '@testing-library/react';
import { useStatuses } from '@namespace/account';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import DefaultUserNotification from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(),
  NOTIFICATION_TYPES: {
    UNVERIFIED_USER: 'unverified_user'
  }
}));

jest.mock('@namespace/cms', () => ({
  PageContext: 'PageContext',
  SiteSettingsContext: 'SiteSettingsContext',
  useOtherSettings: jest.fn(() => ({
    isDefaultUserNotificationEnabled: true
  }))
}));

jest.mock('../../common/NotificationBanner', () => () => (
  <div>NotificationBanner</div>
));

jest.mock('../Page/Layout/layoutMap', () => ({
  LAYOUT_TYPES: {
    THREE_COLUMN_FULL_HD_SMALL_FOOTER: 'threeColumnFullHdSmallFooter'
  }
}));

describe('DefaultUserNotification - useEffect conditions', () => {
  const mockCustomNotification = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useNotifications as jest.Mock).mockReturnValue({
      customNotification: mockCustomNotification
    });

    (useStatuses as jest.Mock).mockReturnValue({
      isNeedSetupLimits: false,
      isNotVerified: true
    });

    (useContext as jest.Mock).mockImplementation((context) => {
      if (context === 'PageContext') {
        return {
          page: {
            pageConfig: { isHeaderVisible: true, isFooterVisible: true },
            layout: { type: '' }
          }
        };
      }
      if (context === 'SiteSettingsContext') {
        return [
          {
            defaultUserNotification: {
              snippetId: null,
              expires: '2024-10-05',
              showIfDocumentsNoEmpty: false
            }
          }
        ];
      }

      return [{ notificationType: null }];
    });

    useUserStore.setState({
      isDefaultRegisteredUser: true,
      documents: [{}],
      role: 'user'
    });
  });

  it('should call customNotification when isDisplayDefaultUserNotification is true, snippetId is null, and isNeedSetupLimits is false', () => {
    const expected = {
      notificationType: 'unverified_user',
      timeout: null
    };

    render(<DefaultUserNotification />);

    expect(mockCustomNotification).toHaveBeenCalledWith(expected);
  });

  it('should call customNotification when isDisplayDefaultUserNotification is true, snippetId is null, isNeedSetupLimits is false, and notificationType is null', () => {
    const expected = {
      notificationType: 'unverified_user',
      timeout: null
    };

    render(<DefaultUserNotification />);

    expect(mockCustomNotification).toHaveBeenCalledWith(expected);
  });

  it('should not call customNotification when isMounted is true', () => {
    const { rerender } = render(<DefaultUserNotification />);

    expect(mockCustomNotification).toHaveBeenCalledTimes(1);

    rerender(<DefaultUserNotification />);

    expect(mockCustomNotification).toHaveBeenCalledTimes(1);
  });
});
