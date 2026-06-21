import { useContext } from 'react';
import { act, renderHook } from '@testing-library/react';
import { DateTime } from 'luxon';
import { useUserStore } from '@namespace/user/src/store';
import getNextTime from './utils/getNextTime';
import { useSessionDurationNotice } from './index';

jest.useFakeTimers();

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  useInterval: jest.fn((callback, delay) => {
    if (delay) {
      setTimeout(callback, 0); // ⬅️ defer to avoid infinite loop
    }
  }),
  usePrevious: jest.fn(),
  getCountryIdFromCookie: jest.fn().mockReturnValue(null),
  getLocalStorageValue: jest.fn().mockReturnValue(null),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'USER_SEGMENTS_FILTER',
    COEF_TYPE: 'COEF_TYPE'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  COEF_TYPE_DECIMAL: 'decimal'
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

const mockNotification = jest.fn();
jest.mock('@namespace/notifications', () => ({
  useNotifications: () => ({
    customNotification: mockNotification
  }),
  NOTIFICATION_TYPES: {
    SESSION_DURATION_NOTICE: 'SESSION_DURATION_NOTICE'
  }
}));

jest.mock('./utils/getHours', () => jest.fn(() => 3));
jest.mock('./utils/isAfterNextTime', () => jest.fn(() => true));
jest.mock('./utils/plusMinutes', () =>
  jest.fn((time, minutes) => time.plus({ minutes }))
);
jest.mock('./utils/getNextTime');

describe('useSessionDurationNotice', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (getNextTime as jest.Mock).mockReturnValue(
      DateTime.now().plus({ minutes: 5 })
    );

    useUserStore.setState({ authTs: Date.now() - 60 * 60 * 1000 });

    (useContext as jest.Mock).mockImplementation(() => [
      {
        responsibleGambling: {
          sessionNoticeDuration: 30
        }
      }
    ]);
  });

  it('triggers notification when time is after next interval', async () => {
    renderHook(() => useSessionDurationNotice());

    await act(() => {
      jest.runOnlyPendingTimers();
      return Promise.resolve();
    });

    expect(mockNotification).toHaveBeenCalledWith({
      notificationType: 'SESSION_DURATION_NOTICE',
      timeout: 10000,
      notificationProps: {
        message: 'responsibleGambling.sessionDurationNotice'
      }
    });
  });
});
