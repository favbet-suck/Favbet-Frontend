import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useUserSettings } from '@namespace/common';
import { usePrevious } from '@namespace/helpers';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import {
  notificationsActions,
  useNotificationsStore
} from '@namespace/notifications/src/store';
import { useMatchPath } from '@namespace/router';
import { useStatuses, useUserStore } from '../../store';
import { getNotificationType } from './utils/getNotificationType';
import { useVerificationStatusNotification } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useUserSettings: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  usePrevious: jest.fn()
}));

jest.mock('@namespace/notifications/src/hooks/useNotifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/notifications/src/store', () => ({
  notificationsActions: {
    removeNotification: jest.fn(),
    hideNotification: jest.fn(),
    showNotification: jest.fn()
  },
  useNotificationsStore: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn()
}));

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useStatuses: jest.fn()
}));

jest.mock('./utils/getNotificationType', () => ({
  getNotificationType: jest.fn()
}));

describe('useVerificationStatusNotification', () => {
  const customNotification = jest.fn();
  const { removeNotification } = notificationsActions;
  const { hideNotification } = notificationsActions;
  const { showNotification } = notificationsActions;

  const accountStatuses = { isNotVerified: true };
  const notificationType = 'unverifiedUser';
  const prevNotificationType = null;
  const notifications = [{ notificationType: 'unverifiedUser' }];

  beforeEach(() => {
    useOtherSettings.mockReturnValue({ isShowVerificationNotification: true });
    useUserSettings.mockReturnValue({
      routesWithHiddenVerificationToast: [],
      allowedStatusNotificationTypesForVerificationToast: []
    });
    usePrevious.mockReturnValue(prevNotificationType);
    useNotifications.mockReturnValue({ customNotification });
    useNotificationsStore.mockReturnValue(notifications);
    useMatchPath.mockReturnValue(null);
    useStatuses.mockReturnValue(accountStatuses);
    getNotificationType.mockReturnValue(notificationType);

    useUserStore.setState({ id: 1 });
  });

  it('should show notification when notificationType is present', () => {
    renderHook(() => useVerificationStatusNotification());

    expect(customNotification).toHaveBeenCalledWith({
      notificationType,
      timeout: null,
      isShown: true
    });
  });

  it('should remove previous notification if type changed', () => {
    usePrevious.mockReturnValue('unverifiedUser');
    getNotificationType.mockReturnValue('passportVerification');
    renderHook(() => useVerificationStatusNotification());

    expect(removeNotification).toHaveBeenCalledWith('unverifiedUser');
  });

  it('should hide notification if shouldHideOnThisPage is true and verication notification is in the queue', () => {
    useNotificationsStore.mockReturnValue(notifications);
    useMatchPath.mockReturnValue({ matched: true });
    renderHook(() => useVerificationStatusNotification());

    expect(hideNotification).toHaveBeenCalled();
  });

  it('should show notification if shouldHideOnThisPage is false', () => {
    useMatchPath.mockReturnValue(null);
    renderHook(() => useVerificationStatusNotification());

    expect(showNotification).toHaveBeenCalled();
  });

  it('should call customNotification with isShown: true when notification should be shown', () => {
    useMatchPath.mockReturnValue(null);
    renderHook(() => useVerificationStatusNotification());

    expect(customNotification).toHaveBeenCalledWith(
      expect.objectContaining({
        notificationType,
        timeout: null,
        isShown: true
      })
    );
  });

  it('should call customNotification with isShown: false when notification should be deferred', () => {
    useMatchPath.mockReturnValue({ matched: true });
    renderHook(() => useVerificationStatusNotification());

    expect(customNotification).toHaveBeenCalledWith({
      isShown: false,
      notificationType: 'unverifiedUser',
      timeout: null
    });
  });

  describe('REPEATED_VERIFICATION_REQUIRED notification', () => {
    it('should show REPEATED_VERIFICATION_REQUIRED notification when user has repeatedVerificationRequired status', () => {
      useStatuses.mockReturnValue({
        repeatedVerificationRequired: true,
        isPassportVerifiedByRisk: true,
        isAdditionalInformationRequired: false,
        isPassportInVerification: false
      });
      useNotificationsStore.mockReturnValue([]);
      getNotificationType.mockReturnValue('repeatedVerificationRequired');
      renderHook(() => useVerificationStatusNotification());

      expect(customNotification).toHaveBeenCalledWith({
        notificationType: 'repeatedVerificationRequired',
        timeout: null,
        isShown: true
      });
    });

    it('should hide REPEATED_VERIFICATION_REQUIRED notification if shouldHideOnThisPage is true and verification notification is in the queue', () => {
      useStatuses.mockReturnValue({
        repeatedVerificationRequired: true,
        isPassportVerifiedByRisk: true,
        isAdditionalInformationRequired: false,
        isPassportInVerification: false
      });
      useNotificationsStore.mockReturnValue([
        { notificationType: 'repeatedVerificationRequired' }
      ]);
      getNotificationType.mockReturnValue('repeatedVerificationRequired');
      useMatchPath.mockReturnValue({ matched: true });

      renderHook(() => useVerificationStatusNotification());

      expect(hideNotification).toHaveBeenCalled();
    });
  });
});
