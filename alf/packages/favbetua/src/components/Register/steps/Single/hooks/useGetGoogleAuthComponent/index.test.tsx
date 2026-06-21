import { act, render } from '@testing-library/react';
import { LOG_ACTIONS, logAction, SOCIAL_AUTH } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import {
  DEFAULT_NOTIFICATION_TYPES,
  useNotifications
} from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { authViaSocialTypes } from '@namespace/user';
import { AuthViaSocialParams } from '../../../components/AuthViaSocial/types';
import { useAfterLoginPage } from '../useAfterLoginPage';
import { useGetGoogleAuthComponent } from '.';

let authViaSocialProps: AuthViaSocialParams = {
  onSuccess: () => Promise.resolve(),
  onValidate: () => Promise.resolve(true),
  onError: () => {},
  formProps: {},
  className: '',
  isRegistration: true,
  'data-role': ''
};

jest.mock('../../../components/AuthViaSocial', () => ({
  AuthViaSocial: (props: AuthViaSocialParams) => {
    authViaSocialProps = props;
    return null;
  }
}));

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

jest.mock('../useAfterLoginPage', () => ({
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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Host(props: any): any {
  const el = useGetGoogleAuthComponent(props.args);
  return el;
}

describe('useGetGoogleAuthComponent', () => {
  const formMethodsMock = {
    clearErrors: jest.fn(),
    trigger: jest.fn(),
    setFormErrors: jest.fn(),
    setError: jest.fn()
  };

  const createErrorResponse = (err: unknown) =>
    err as unknown as authViaSocialTypes.Response;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderHookReturn = (args: any) => {
    return render(<Host args={args} />);
  };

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

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      await authViaSocialProps.onValidate();

      expect(formMethodsMock.clearErrors).toHaveBeenCalled();
    });

    it('should call "trigger" with right params', async () => {
      formMethodsMock.trigger.mockResolvedValue(true);

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      await authViaSocialProps.onValidate();

      const expectedParams = [
        'confirmRulesAgreements',
        'confirmProcessingPersonalData'
      ];

      expect(formMethodsMock.trigger).toHaveBeenCalledWith(expectedParams);
    });

    it('should validate form fields correctly', async () => {
      formMethodsMock.trigger.mockResolvedValue(true);

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      const result = await authViaSocialProps.onValidate();
      const expected = true;

      expect(result).toBe(expected);
    });

    it('should show global error on validation failure', async () => {
      const onValidationError = jest.fn();
      const tMock = (k: string) => k;

      formMethodsMock.trigger.mockResolvedValue(false);

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        onValidationError,
        t: tMock
      });

      await act(async () => {
        await authViaSocialProps.onValidate();
      });

      expect(onValidationError).toHaveBeenCalledWith(
        'web.login.socialmedia.termserror'
      );
    });

    it('should not show global error on validation success', async () => {
      formMethodsMock.trigger.mockResolvedValue(true);

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      await act(async () => {
        await authViaSocialProps.onValidate();
      });

      expect(formMethodsMock.setFormErrors).not.toHaveBeenCalled();
    });
  });

  describe('handle failure', () => {
    it('should call "setFormErrors"', () => {
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      const error = createErrorResponse({
        error: 'popup_closed_by_user',
        errorCode: 123,
        data: {
          blockCode: 2
        }
      });

      act(() => {
        authViaSocialProps.onError(error);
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
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      const error = createErrorResponse({
        error: 'popup_closed_by_user',
        errorCode: 123,
        data: {
          blockCode: 2
        }
      });

      act(() => {
        authViaSocialProps.onError(error);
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
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      const error = createErrorResponse({
        error: 'popup_closed_by_user',
        errorCode: 123
      });

      act(() => {
        authViaSocialProps.onError(error);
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

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      const error = createErrorResponse({ errorCode: 'pds_1024' });

      act(() => {
        authViaSocialProps.onError(error);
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
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        isRegistration: true,
        onError: mockOnError
      });

      const error = createErrorResponse({ errorCode: 'pds_1024' });

      authViaSocialProps.onError(error);
      const expected = [error];

      expect(mockOnError).toHaveBeenCalledWith(expected);
    });

    it('should not redirect from "Register" to "Register" page on "user not found" error', () => {
      const pushMock = jest.fn();
      (useHistory as jest.Mock).mockReturnValue({ push: pushMock });

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        isRegistration: true
      });

      const error = createErrorResponse({ errorCode: 'pds_1024' });

      act(() => {
        authViaSocialProps.onError(error);
      });

      expect(pushMock).not.toHaveBeenCalled();
    });

    it('should not call "customNotification" for "Registration" page on "user not found" error', () => {
      const customNotificationMock = jest.fn();
      (useNotifications as jest.Mock).mockReturnValue({
        customNotification: customNotificationMock
      });

      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        isRegistration: true
      });

      const error = { errorCode: 'pds_1024' };

      act(() => {
        authViaSocialProps.onError(error);
      });

      expect(customNotificationMock).not.toHaveBeenCalled();
    });
  });

  describe('handle registration', () => {
    it('should not call "login" on "newReg" true', async () => {
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        isRegistration: true
      });

      await act(async () => {
        await authViaSocialProps.onSuccess({ newReg: true });
      });

      expect(loginMock).not.toHaveBeenCalledWith();
    });

    it('should call "login" on "newReg" false', async () => {
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        isRegistration: true
      });

      await act(async () => {
        await authViaSocialProps.onSuccess({ newReg: false });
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
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        isRegistration: true,
        onSuccess: mockOnSuccess
      });

      await act(async () => {
        await authViaSocialProps.onSuccess({ newReg: true });
      });

      const expected = { newReg: true };

      expect(mockOnSuccess).toHaveBeenCalledWith(expected);
    });

    it('should call "onSuccess" on "newReg" false', async () => {
      const mockOnSuccess = jest.fn();
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock,
        isRegistration: true,
        onSuccess: mockOnSuccess
      });

      await act(async () => {
        await authViaSocialProps.onSuccess({ newReg: false });
      });

      expect(mockOnSuccess).toHaveBeenCalledWith({ newReg: false });
    });

    it('should call logAmplitude with correct params on new registration', async () => {
      renderHookReturn({
        formMethods: formMethodsMock,
        isRegistration: true,
        login: loginMock
      });

      await act(async () => {
        await authViaSocialProps.onSuccess({ newReg: true });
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
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      await act(async () => {
        await authViaSocialProps.onSuccess({ newReg: false });
      });

      const expectedParams = {
        nextPage: '/login-success',
        withAutoLogin: false,
        withAmplitudeAnalytics: true
      };

      expect(loginMock).toHaveBeenCalledWith(expectedParams);
    });

    it('should call logAmplitude with correct params on new registration', async () => {
      renderHookReturn({
        formMethods: formMethodsMock,
        login: loginMock
      });

      await act(async () => {
        await authViaSocialProps.onSuccess({ newReg: false });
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
