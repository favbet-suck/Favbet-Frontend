import { renderHook } from '@testing-library/react';
import { DOCUMENT_STATUSES } from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { useDocumentsStatus } from '@namespace/user/src/store';
import { useUnverifiedUser } from '.';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  useDocumentsStatus: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(),
  NOTIFICATION_TYPES: { UNVERIFIED_USER: 'UNVERIFIED_USER' }
}));

describe('useUnverifiedUser', () => {
  const customNotification = jest.fn();

  beforeEach(() => {
    (useNotifications as jest.Mock).mockReturnValue({ customNotification });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('when notification should be triggered', () => {
    it('triggers notification when user is unverified and conditions match', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: false,
        isFreeToPlayWithoutVerifiedDocs: false
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: false,
        status: DOCUMENT_STATUSES.NOT_VERIFIED,
        isDefaultRegisteredUser: true
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).toHaveBeenCalledWith({
        notificationType: NOTIFICATION_TYPES.UNVERIFIED_USER,
        timeout: null
      });
    });

    it('triggers notification when free-to-play is allowed but it does not matter', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: false,
        isFreeToPlayWithoutVerifiedDocs: true,
        isFreeToPlayWithoutVerifiedDocsOptions: { ignoreForNotification: true }
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: false,
        status: DOCUMENT_STATUSES.NOT_VERIFIED,
        isDefaultRegisteredUser: true
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).toHaveBeenCalledWith({
        notificationType: NOTIFICATION_TYPES.UNVERIFIED_USER,
        timeout: null
      });
    });

    it('triggers notification when free-to-play is not allowed but it does not matter', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: false,
        isFreeToPlayWithoutVerifiedDocs: false,
        isFreeToPlayWithoutVerifiedDocsOptions: { ignoreForNotification: true }
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: false,
        status: DOCUMENT_STATUSES.NOT_VERIFIED,
        isDefaultRegisteredUser: true
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).toHaveBeenCalledWith({
        notificationType: NOTIFICATION_TYPES.UNVERIFIED_USER,
        timeout: null
      });
    });
  });

  describe('when notification should not be triggered', () => {
    it('does not trigger notification when verification notification is shown', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: true,
        isFreeToPlayWithoutVerifiedDocs: false
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: false,
        status: DOCUMENT_STATUSES.VERIFIED,
        isDefaultRegisteredUser: true
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).not.toHaveBeenCalled();
    });

    it('does not trigger notification when user is verified', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: false,
        isFreeToPlayWithoutVerifiedDocs: false
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: true,
        status: DOCUMENT_STATUSES.VERIFIED,
        isDefaultRegisteredUser: true
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).not.toHaveBeenCalled();
    });

    it('does not trigger notification when document is pending or verified', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: false,
        isFreeToPlayWithoutVerifiedDocs: false
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: false,
        status: DOCUMENT_STATUSES.PENDING,
        isDefaultRegisteredUser: true
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).not.toHaveBeenCalled();
    });

    it('does not trigger notification when free-to-play is allowed', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: false,
        isFreeToPlayWithoutVerifiedDocs: true
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: false,
        status: DOCUMENT_STATUSES.VERIFIED,
        isDefaultRegisteredUser: true
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).not.toHaveBeenCalled();
    });

    it('does not trigger notification when user is not default registered but free-to-play is allowed', () => {
      useOtherSettings.mockReturnValue({
        isShowVerificationNotification: false,
        isFreeToPlayWithoutVerifiedDocs: true
      });
      (useDocumentsStatus as jest.Mock).mockReturnValue({
        verified: false,
        status: DOCUMENT_STATUSES.VERIFIED,
        isDefaultRegisteredUser: false
      });

      renderHook(() => useUnverifiedUser());

      expect(customNotification).not.toHaveBeenCalled();
    });
  });
});
