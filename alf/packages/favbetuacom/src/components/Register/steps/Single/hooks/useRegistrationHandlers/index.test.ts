import { renderHook } from '@testing-library/react';
import { logAction, logPostConversionTracking } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { useRegistrationHandlers } from '.';

jest.mock('@namespace/user', () => ({}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({
    push: jest.fn()
  }),
  useSearchParams: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/ab-test', () => ({
  useSetCustomABTest: jest.fn().mockReturnValue(() => {})
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn().mockReturnValue({
    successNotification: jest.fn()
  })
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    REGISTRATION_FINALIZE: 'REGISTRATION_FINALIZE',
    REGISTRATION_SUCCESS: 'REGISTRATION_SUCCESS',
    POST_REGISTRATION: 'POST_REGISTRATION',
    AB_TEST_DEPOSIT_POPUP: 'AB_TEST_DEPOSIT_POPUP',
    REGISTRATION_DOUBLE_EMAIL: 'REGISTRATION_DOUBLE_EMAIL',
    REGISTRATION_FAILED: 'REGISTRATION_FAILED'
  },
  logAction: jest.fn(),
  logPostConversionTracking: jest.fn(),
  useLogAmplitude: jest.fn().mockReturnValue(() => {}),
  useGetAmplitude: jest.fn().mockReturnValue({
    isUserPropertiesEnabled: false,
    amplitude: {
      identity: jest.fn()
    }
  })
}));

jest.mock('@namespace/helpers', () => ({
  COOKIES_KEYS: {
    AFFILIATE_TIMESTAMP: 'AFFILIATE_TIMESTAMP'
  },
  getCookie: jest.fn(),
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    registerEmailUpdate: '/registerEmailUpdate'
  }),
  useOtherSettings: jest.fn().mockReturnValue({
    postConversionType: 'postConversionType',
    registration: {
      navigateBalanceOnCompletion: false
    }
  })
}));

jest.mock('@namespace/i18n', () => ({
  DATE_FORMATS_TYPES: {
    MESSAGES_NEW: 'MESSAGES_NEW'
  },
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((v) => v),
    language: ''
  })
}));

jest.mock('../useRegisterSuccessRedirectLink', () => ({
  useRegisterSuccessRedirectLink: jest.fn().mockReturnValue('/deposit')
}));

describe('src/components/Register/steps/Single/hooks/useRegistrationHandlers', () => {
  const mockLogin = jest.fn();
  const mockOnError = jest.fn();

  const defaultParams = {
    defaultCountryCode: 'US',
    login: mockLogin,
    onError: mockOnError
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('"onSuccess" handler', () => {
    it('should call "mockLogin"', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        postConversionType: 'postConversionType',
        registration: {
          navigateBalanceOnCompletion: true
        }
      });

      const { result: resultHook } = renderHook(() =>
        useRegistrationHandlers(defaultParams)
      );

      resultHook.current.onSuccess();

      const expected = {
        nextPage: '/deposit',
        withAutoLogin: false
      };

      expect(mockLogin).toHaveBeenCalledWith(expected);
    });

    it('should call "logAction"', () => {
      const { result: resultHook } = renderHook(() =>
        useRegistrationHandlers(defaultParams)
      );

      const fields = {
        email: 'test@example.com',
        password: 'pass',
        country: 'US',
        promo: 'PROMO123'
      };

      resultHook.current.onSuccess({ fields });

      expect(logAction).toHaveBeenCalledWith(
        'REGISTRATION_SUCCESS',
        expect.any(Object)
      );
    });

    it('should call "logPostConversionTracking"', () => {
      const { result: resultHook } = renderHook(() =>
        useRegistrationHandlers(defaultParams)
      );

      const fields = {
        email: 'test@example.com',
        password: 'pass',
        country: 'US',
        promo: 'PROMO123'
      };

      resultHook.current.onSuccess({ fields });

      expect(logPostConversionTracking).toHaveBeenCalledWith(
        'POST_REGISTRATION',
        'postConversionType'
      );
    });
  });

  describe.skip('"onError" handler', () => {
    it('should call "push" on "redirect-to-email-update" error', () => {
      const mockPush = jest.fn();

      (useHistory as jest.Mock).mockReturnValue({
        push: mockPush
      });

      const { result: resultHook } = renderHook(() =>
        useRegistrationHandlers(defaultParams)
      );

      const error = [
        {
          key: 'email',
          errorCode: 1599
        }
      ];

      resultHook.current.onError(error);

      const expected = '/registerEmailUpdate';

      expect(mockPush).toHaveBeenCalledWith(expected);
    });

    it('should call "logAction" on general error', () => {
      const { result: resultHook } = renderHook(() =>
        useRegistrationHandlers(defaultParams)
      );

      const error = [{ key: 'email', errorCode: 100 }];

      resultHook.current.onError(error);

      expect(logAction).toHaveBeenCalledWith('REGISTRATION_FAILED', { error });
    });
  });
});
