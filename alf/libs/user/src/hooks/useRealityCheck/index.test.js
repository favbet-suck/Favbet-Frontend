import { useContext } from 'react';
import { renderHook } from '@testing-library/react';
import { SiteSettingsContext, useResponsibleGamblingV2 } from '@namespace/cms';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { socketSubscribe } from '@namespace/socket';
import { useRealityCheck } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(),
  useCallback: jest.fn((fn) => fn),
  useEffect: jest.fn((fn) => fn())
}));

jest.mock('@namespace/notifications/src/hooks/useNotifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/notifications/src/constants', () => ({
  NOTIFICATION_TYPES: {
    REALITYCHECK: 'REALITYCHECK'
  }
}));

jest.mock('@namespace/socket', () => ({
  socketSubscribe: jest.fn(),
  socketUnsubscribe: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    f: {
      getDateTime: jest.fn(() => ({
        diffNow: jest.fn(() => ({ hours: 2, minutes: 30 }))
      }))
    }
  }),
  useLocation: jest.fn().mockReturnValue({
    pathname: '/ru/results',
    search: ''
  })
}));
jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: jest.fn() }),
  useSearchParams: jest.fn(() => ({ redirectUrl: '' }))
}));

jest.mock('./hooks/makeNotificationMessage', () => ({
  useNotificationMessage: jest.fn(() => ({
    create: jest.fn((data) => ({
      body: 'Notification body',
      title: `Notification message with ${data}`
    }))
  }))
}));

jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useGeneralRoutes: jest.fn().mockReturnValue({
    home: '/home'
  }),
  useResponsibleGamblingV2: jest.fn()
}));

describe('useRealityCheck', () => {
  let mockCustomNotification;

  beforeEach(() => {
    jest.clearAllMocks();
    mockCustomNotification = jest.fn();

    useNotifications.mockReturnValue({
      customNotification: mockCustomNotification
    });
    useResponsibleGamblingV2.mockReturnValue({
      isResponsibleGamblingV2: false
    });
  });

  it('should subscribe to socket when isRealityCheck is true', () => {
    useResponsibleGamblingV2.mockReturnValue({
      isResponsibleGamblingV2: false
    });
    useContext.mockImplementation((context) => {
      if (context === SiteSettingsContext) {
        return [
          {
            responsibleGambling: {
              isRealityCheck: true,
              isShowReport: false,
              hideRealityCheckNotificationPeriod: false
            }
          }
        ];
      }
      return [];
    });

    renderHook(() => useRealityCheck());

    expect(socketSubscribe).toHaveBeenCalledTimes(1);
    expect(socketSubscribe).toHaveBeenCalledWith({
      name: 'responsible_gambling_report',
      types: ['responsible_gambling_report'],
      callback: expect.any(Function)
    });
  });

  it('should call customNotification when callback is triggered and limitsV2.enabled is true', () => {
    useResponsibleGamblingV2.mockReturnValue({
      isResponsibleGamblingV2: true
    });

    useContext.mockImplementation((context) => {
      if (context === SiteSettingsContext) {
        return [
          {
            responsibleGambling: {
              isRealityCheck: false,
              isShowReport: false,
              hideRealityCheckNotificationPeriod: false
            }
          }
        ];
      }
      return [];
    });

    renderHook(() => useRealityCheck());

    const { callback } = socketSubscribe.mock.calls[0][0];

    const payloadData = {
      from_ts: Date.now(),
      total: '',
      win: '',
      bets: '',
      currency: ''
    };

    callback({ data: payloadData });

    expect(mockCustomNotification).toHaveBeenCalledTimes(1);
    expect(mockCustomNotification).toHaveBeenCalledWith({
      notificationProps: {
        body: 'Notification body',
        title: `Notification message with ${payloadData}`
      },
      notificationType: 'REALITYCHECK',
      timeout: null
    });
  });

  it('should call customNotification when callback is triggered', () => {
    useContext.mockImplementation((context) => {
      if (context === SiteSettingsContext) {
        return [
          {
            responsibleGambling: {
              isRealityCheck: true,
              isShowReport: false,
              hideRealityCheckNotificationPeriod: false
            }
          }
        ];
      }
      return [];
    });

    renderHook(() => useRealityCheck());

    const { callback } = socketSubscribe.mock.calls[0][0];
    callback({ data: 'test data' });

    expect(mockCustomNotification).toHaveBeenCalledTimes(1);
    expect(mockCustomNotification).toHaveBeenCalledWith({
      notificationProps: {
        body: 'Notification body',
        title: 'Notification message with test data'
      },
      notificationType: 'REALITYCHECK',
      timeout: null
    });
  });

  it('should not subscribe when isRealityCheck is false', () => {
    useContext.mockImplementation((context) => {
      if (context === SiteSettingsContext) {
        return [
          {
            responsibleGambling: {
              isRealityCheck: false
            }
          }
        ];
      }
      return [];
    });

    renderHook(() => useRealityCheck());

    expect(socketSubscribe).not.toHaveBeenCalled();
  });
});
