// import { matchPath } from 'react-router';
import { renderHook } from '@testing-library/react';
// eslint-disable-next-line @alf/loop-deps
import { useStatuses } from '@namespace/account/src/hooks/useStatuses';
import { useOtherSettings } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useMatchPaths } from '@namespace/router';
import { useMandatoryDepositLimit } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/account/src/hooks/useStatuses', () => ({
  useStatuses: jest.fn().mockReturnValue({
    isNeedSetupLimits: true,
    isPassportVerifiedByRisk: true,
    isAdditionalInformationRequired: false,
    isPassportInVerification: false
  })
}));

let mockCustomNotification;
jest.mock('@namespace/notifications/src/hooks/useNotifications', () => {
  mockCustomNotification = jest.fn();

  return {
    useNotifications: jest.fn().mockReturnValue({
      customNotification: mockCustomNotification
    })
  };
});

let mockGetLocalStorageValue;
let mockSetLocalStorageValue;
jest.mock('@namespace/helpers', () => {
  mockGetLocalStorageValue = jest
    .fn()
    .mockReturnValue({ status: 'unitialized' });
  mockSetLocalStorageValue = jest.fn();

  return {
    getLocalStorageValue: mockGetLocalStorageValue,
    setLocalStorageValue: mockSetLocalStorageValue,
    getSessionStorageValue: jest.fn().mockReturnValue(''),
    LOCAL_STORAGE_KEYS: {
      NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE:
        'noticationMandatoryDepositLimitState'
    },
    SESSION_STORAGE_KEYS: {
      PREV_PATHNAME: 'PREV_PATHNAME'
    }
  };
});

let mockGamingActivity;
let mockMandatoryLimit;
let mockMandatoryLimitGame;
let mockLogin;
let mockChangeBlockedEmail;
let mockChangeBlockedEmailPending;
let mockConfirmEmailChange;

jest.mock('@namespace/cms', () => {
  mockGamingActivity = '/gaming-activity';
  mockMandatoryLimit = '/mandatory-limit';
  mockMandatoryLimitGame = '/mandatory-limit-game-restrictions';
  mockLogin = '/login';
  mockChangeBlockedEmail = '/change-blocked-email';
  mockChangeBlockedEmailPending = '/change-blocked-email/pending';
  mockConfirmEmailChange = '/confirm_email_change';

  return {
    useOtherSettings: jest.fn().mockReturnValue({
      isNeedSetupDepositLimitCheck: true,
      notifications: {
        notificationsTypesByPriorities: [
          'UNVERIFIED_USER',
          'MANDATORY_DEPOSIT_LIMIT'
        ]
      }
    }),
    useGeneralRoutes: jest.fn().mockReturnValue({
      gamingActivity: mockGamingActivity,
      mandatoryLimit: mockMandatoryLimit,
      mandatoryLimitGame: mockMandatoryLimitGame,
      login: mockLogin,
      changeBlockedEmail: mockChangeBlockedEmail,
      changeBlockedEmailPending: mockChangeBlockedEmailPending,
      confirmEmailChange: mockConfirmEmailChange
    })
  };
});

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn().mockReturnValue([{ popup: false }]),
  useMatchPaths: jest.fn().mockReturnValue(true)
}));

let mockRemoveNotification;
jest.mock('@namespace/notifications/src/store', () => {
  mockRemoveNotification = jest.fn();

  return {
    notificationsActions: {
      removeNotification: mockRemoveNotification
    },
    useNotificationsStore: jest.fn().mockReturnValue([
      {
        notificationType: 'MANDATORY_DEPOSIT_LIMIT'
      }
    ])
  };
});

describe('useMandatoryDepositLimit', () => {
  beforeEach(() => {
    useLocation.mockReturnValue({ pathname: '/current-path' });
  });

  it('should not show notification if isNeedSetupDepositLimitCheck is false', () => {
    useOtherSettings.mockReturnValueOnce({
      isNeedSetupDepositLimitCheck: false,
      notifications: {
        notificationsTypesByPriorities: [
          'UNVERIFIED_USER',
          'MANDATORY_DEPOSIT_LIMIT'
        ]
      }
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should not show notification if isNeedSetupLimits is false', () => {
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: false,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: true,
      isPassportInVerification: true
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should not show notification if isNeedSetupLimits is true and isPassportVerifiedByRisk, isAdditionalInformationRequired, isPassportInVerification are equal to false', () => {
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should show notification if isNeedSetupLimits is true and isPassportVerifiedByRisk is true', () => {
    const expected = {
      notificationType: NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT,
      timeout: null
    };
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });
    useMatchPaths.mockReturnValue(false);

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).toHaveBeenCalledWith(expected);
  });

  it('should show notification if isNeedSetupLimits is true and isAdditionalInformationRequired is true', () => {
    const expected = {
      notificationType: NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT,
      timeout: null
    };
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: true,
      isPassportInVerification: false
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).toHaveBeenCalledWith(expected);
  });

  it('should show notification if isNeedSetupLimits is true and isPassportInVerification is true', () => {
    const expected = {
      notificationType: NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT,
      timeout: null
    };
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: false,
      isPassportInVerification: true
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).toHaveBeenCalledWith(expected);
  });

  it('should not render notification if user on mandatoryLimit route', () => {
    useLocation.mockReturnValue({ pathname: mockMandatoryLimit });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should not render notification  if user on gamingActivity route', () => {
    useLocation.mockReturnValue({ pathname: mockGamingActivity });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('sshould not render notification  if user on login route', () => {
    useLocation.mockReturnValue({ pathname: mockLogin });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should not render notification  if user on changeBlockedEmail route', () => {
    useLocation.mockReturnValue({ pathname: mockChangeBlockedEmail });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should not render notification  if user on changeBlockedEmailPending route', () => {
    useLocation.mockReturnValue({ pathname: mockChangeBlockedEmailPending });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should not render notification  if user on confirmEmailChange route', () => {
    useLocation.mockReturnValue({ pathname: mockConfirmEmailChange });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should set noticationMandatoryDepositLimitState to {status: "opened"} in local storage when deposit limit notification is mounted', () => {
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
      'noticationMandatoryDepositLimitState',
      {
        status: 'opened',
        prevSection: 'current-path'
      }
    );
  });

  it('should set noticationMandatoryDepositLimitState to {status: "closed"} in local storage when deposit limit notification is unmounted', () => {
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: false,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
      'noticationMandatoryDepositLimitState',
      {
        status: 'closed'
      }
    );
  });

  it('should close notification if user on the mandatoryLimitGame page', () => {
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });

    useLocation.mockReturnValue({ pathname: mockMandatoryLimitGame });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
      'noticationMandatoryDepositLimitState',
      {
        status: 'closed'
      }
    );
  });

  it('should close notification if user on /show-game/ page', () => {
    useStatuses.mockReturnValueOnce({
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });

    useLocation.mockReturnValue({
      pathname: '/casino/show-game/3-oaks/sun-of-egypt-4/?playMode=demo'
    });

    renderHook(() => useMandatoryDepositLimit());

    expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
      'noticationMandatoryDepositLimitState',
      {
        status: 'closed'
      }
    );
  });
});
