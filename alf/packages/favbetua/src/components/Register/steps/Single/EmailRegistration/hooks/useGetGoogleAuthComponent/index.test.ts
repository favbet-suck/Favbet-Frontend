import { act } from '@testing-library/react';
import { LOG_ACTIONS, logAction, SOCIAL_AUTH } from '@namespace/analytics';
import { FORM_ERRORS_TYPES } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  DEFAULT_NOTIFICATION_TYPES,
  useNotifications
} from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { authViaSocialTypes } from '@namespace/user';
import { useAfterLoginPage } from '../../../hooks/useAfterLoginPage';
import { useGetGoogleAuthComponent } from '.';

jest.mock('@namespace/notifications', () => ({
  DEFAULT_NOTIFICATION_TYPES: {
    ERROR: 'error'
  },
  useNotifications: jest.fn().mockReturnValue({
    customNotification: jest.fn()
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((v) => v)
  })
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({
    push: jest.fn()
  })
}));

jest.mock('../../../hooks/useAfterLoginPage', () => ({
  useAfterLoginPage: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    register: '/registration'
  })
}));

const mockLogAmplitude = jest.fn();

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  useLogAmplitude: () => mockLogAmplitude,
  SOCIAL_AUTH: {
    GOOGLE_MEDIA_NAME: 'GOOGLE_MEDIA_NAME'
  },
  LOG_ACTIONS: {
    LOGIN_FAILED: 'LOGIN_FAILED',
    REGISTRATION_SUCCESS: 'REGISTRATION_SUCCESS',
    REGISTRATION_FAILED: 'REGISTRATION_FAILED',
    REGISTRATION_SOCIAL_SUBMIT: 'REGISTRATION_SOCIAL_SUBMIT',
    LOGIN_SOCIAL_SUBMIT: 'LOGIN_SOCIAL_SUBMIT'
  }
}));

describe('useGetGoogleAuthComponent', () => {
  const formMethodsMock = {
    clearErrors: jest.fn(),
    trigger: jest.fn(),
    setFormErrors: jest.fn(),
    setError: jest.fn()
  };

  const createErrorResponse = (err: unknown) =>
    err as unknown as authViaSocialTypes.Response;

  const loginMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useI18n as jest.Mock).mockReturnValue({
      t: (key: string) => key,
      language: 'en'
    });

    (useAfterLoginPage as jest.Mock).mockReturnValue({
      get: ({ isRegistration }: { isRegistration: boolean }) =>
        isRegistration ? '/register-success' : '/login-success'
    });
  });

  describe('handle validate', () => {
    it('should call "clearErrors"', async () => {
      formMethodsMock.trigger.mockResolvedValue(true);

      const { result: hookResult } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      await hookResult.current.onValidate();

      const result = formMethodsMock.clearErrors;

      expect(result).toHaveBeenCalled();
    });

    it('should call "trigger" with right params', async () => {
      formMethodsMock.trigger.mockResolvedValue(true);

      const { result: hookResult } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      await hookResult.current.onValidate();

      const result = formMethodsMock.trigger;
      const expectedParams = [
        'confirmAge21',
        'confirmRulesAgreements',
        'receiveNotifications',
        'confirmProcessingPersonalData'
      ];

      expect(result).toHaveBeenCalledWith(expectedParams);
    });

    it('should validate form fields correctly', async () => {
      formMethodsMock.trigger.mockResolvedValue(true);

      const { result: hookResult } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      const result = await hookResult.current.onValidate();
      const expected = true;

      expect(result).toBe(expected);
    });

    it('should show global error on validation failure', async () => {
      formMethodsMock.trigger.mockResolvedValue(false);

      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      await act(async () => {
        await result.current.onValidate();
      });

      const expectedParams1 = expect.objectContaining({
        errors: [
          expect.objectContaining({
            key: FORM_ERRORS_TYPES.GLOBAL_ERROR
          })
        ]
      });

      expect(formMethodsMock.setFormErrors).toHaveBeenCalledWith(
        expectedParams1
      );
    });

    it('should not show global error on validation success', async () => {
      formMethodsMock.trigger.mockResolvedValue(true);

      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      await act(async () => {
        await result.current.onValidate();
      });

      expect(formMethodsMock.setFormErrors).not.toHaveBeenCalled();
    });
  });

  describe('handle failure', () => {
    it('should call "setFormErrors"', () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      const error = createErrorResponse({
        error: 'popup_closed_by_user',
        errorCode: 123,
        data: {
          blockCode: 2
        }
      });

      act(() => {
        result.current.onError(error);
      });

      const expectedParams1 = expect.objectContaining({
        errors: [
          expect.objectContaining({
            key: 'globalError'
          })
        ]
      });

      expect(formMethodsMock.setFormErrors).toHaveBeenCalledWith(
        expectedParams1
      );
    });

    it('should call setFormErrors on social error', () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      const error = createErrorResponse({
        error: 'popup_closed_by_user',
        errorCode: 123,
        data: {
          blockCode: 2
        }
      });

      act(() => {
        result.current.onError(error);
      });

      expect(formMethodsMock.setFormErrors).toHaveBeenCalledWith(
        expect.objectContaining({
          errors: [
            expect.objectContaining({
              key: 'globalError'
            })
          ]
        })
      );
    });

    it('should call "logAction" on onError', () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      const error = createErrorResponse({
        error: 'popup_closed_by_user',
        errorCode: 123
      });

      act(() => {
        result.current.onError(error);
      });

      const expectedParams1 = 'LOGIN_FAILED';
      const expectedParams2 = {
        errorCode: 123
      };

      expect(logAction).toHaveBeenCalledWith(expectedParams1, expectedParams2);
    });

    it('should call "customNotification" for "Login" page on "user not found" error', () => {
      const customNotificationMock = jest.fn();
      (useNotifications as jest.Mock).mockReturnValue({
        customNotification: customNotificationMock
      });

      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      const error = createErrorResponse({ errorCode: 'pds_1024' });

      act(() => {
        result.current.onError(error);
      });

      const expected = {
        notificationProps: {
          message: 'web.login.socialmedia.noaccount'
        },
        notificationType: DEFAULT_NOTIFICATION_TYPES.ERROR,
        timeout: 3000
      };

      expect(customNotificationMock).toHaveBeenNthCalledWith(1, expected);
    });

    it('should call "onError" as param', () => {
      const mockOnError = jest.fn();

      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock,
            isRegistration: true,
            onError: mockOnError
          })
      });
      const error = createErrorResponse({ errorCode: 'pds_1024' });

      result.current.onError(error);
      const expected = [error];

      expect(mockOnError).toHaveBeenCalledWith(expected);
    });

    it('should not redirect from "Register" to "Register" page on "user not found" error', () => {
      const pushMock = jest.fn();
      (useHistory as jest.Mock).mockReturnValue({ push: pushMock });

      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock,
            isRegistration: true
          })
      });

      const error = createErrorResponse({ errorCode: 'pds_1024' });

      act(() => {
        result.current.onError(error);
      });

      expect(pushMock).not.toHaveBeenCalled();
    });

    it('should not call "customNotification" for "Registration" page on "user not found" error', () => {
      const customNotificationMock = jest.fn();
      (useNotifications as jest.Mock).mockReturnValue({
        customNotification: customNotificationMock
      });

      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock,
            isRegistration: true
          })
      });

      const error = { errorCode: 'pds_1024' };

      act(() => {
        result.current.onError(error);
      });

      expect(customNotificationMock).not.toHaveBeenCalled();
    });
  });

  describe('handle registration', () => {
    it('should not call "login" on "newReg" true', async () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock,
            isRegistration: true
          })
      });

      await act(async () => {
        await result.current.onSuccess({ newReg: true });
      });

      expect(loginMock).not.toHaveBeenCalledWith();
    });

    it('should call "login" on "newReg" false', async () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock,
            isRegistration: true
          })
      });

      await act(async () => {
        await result.current.onSuccess({ newReg: false });
      });

      const expected = {
        nextPage: '/login-success',
        withAutoLogin: false,
        withAmplitudeAnalytics: true
      };

      expect(loginMock).toHaveBeenCalledWith(expected);
    });

    it('should call "onSuccess" on "newReg" true', async () => {
      const mockOnSuccess = jest.fn();
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock,
            isRegistration: true,
            onSuccess: mockOnSuccess
          })
      });

      await act(async () => {
        await result.current.onSuccess({ newReg: true });
      });

      const expected = { newReg: true };

      expect(mockOnSuccess).toHaveBeenCalledWith(expected);
    });

    it('should call "onSuccess" on "newReg" false', async () => {
      const mockOnSuccess = jest.fn();
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock,
            isRegistration: true,
            onSuccess: mockOnSuccess
          })
      });

      await act(async () => {
        await result.current.onSuccess({ newReg: false });
      });

      expect(mockOnSuccess).toHaveBeenCalledWith({ newReg: false });
    });

    it('should call logAmplitude with correct params on new registration', async () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            isRegistration: true,
            login: loginMock
          })
      });

      await act(async () => {
        await result.current.onSuccess({ newReg: true });
      });

      const expected = {
        actionName: LOG_ACTIONS.REGISTRATION_SOCIAL_SUBMIT,
        attributes: {
          mediaName: SOCIAL_AUTH.GOOGLE_MEDIA_NAME
        }
      };

      expect(mockLogAmplitude).toHaveBeenCalledWith(expected);
    });
  });

  describe('handle signing in', () => {
    it('should call login with right params', async () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      await act(async () => {
        await result.current.onSuccess({ newReg: false });
      });

      const expectedParams = {
        nextPage: '/login-success',
        withAutoLogin: false,
        withAmplitudeAnalytics: true
      };

      expect(loginMock).toHaveBeenCalledWith(expectedParams);
    });

    it('should call logAmplitude with correct params on new registration', async () => {
      const { result } = global.renderHookWithProps({
        providers: [],
        getHook: () =>
          useGetGoogleAuthComponent({
            formMethods: formMethodsMock,
            login: loginMock
          })
      });

      await act(async () => {
        await result.current.onSuccess({ newReg: false });
      });

      const expected = {
        actionName: LOG_ACTIONS.LOGIN_SOCIAL_SUBMIT,
        attributes: {
          mediaName: SOCIAL_AUTH.GOOGLE_MEDIA_NAME
        }
      };

      expect(mockLogAmplitude).toHaveBeenCalledWith(expected);
    });
  });
});
