import getAccountingError from '@alf/validators/src/core/getAccountingError';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { setFormErrors } from '@namespace/forms';
import * as helpers from '@namespace/helpers';
import { handleSubmitFactory } from './index';

jest.mock('@namespace/analytics', () => ({
  ...jest.requireActual('@namespace/analytics'),
  logAction: jest.fn(),
  logPostConversionTracking: jest.fn(),
  LOG_ACTIONS: {
    REGISTRATION_FAILED: 'REGISTRATION_FAILED',
    REGISTRATION_SUCCESS: 'REGISTRATION_SUCCESS',
    POST_REGISTRATION: 'POST_REGISTRATION'
  }
}));

jest.mock('@namespace/forms', () => ({
  setFormErrors: jest.fn()
}));

jest.mock('@alf/validators/src/core/getAccountingError', () => jest.fn());

describe('handleSubmitFactory', () => {
  const baseParams = {
    formData: {},
    language: 'en',
    isEnableWelcomePack: false,
    welcomePacks: [],
    createUser: jest.fn(),
    login: jest.fn(),
    registerSuccess: '/welcome',
    locationFrom: 'home',
    postConversionType: 'post',
    setError: jest.fn(),
    onGoToStep: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create user after successful registration', async () => {
    const mockData = { userInfo: { id: 123 } };
    jest
      .spyOn(helpers, 'asyncAttempt')
      .mockImplementation(
        async (fn: (...args: unknown[]) => unknown, ...args: unknown[]) => {
          await fn(...args);
          return [null, mockData];
        }
      );

    const handleSubmit = handleSubmitFactory(baseParams);

    const fields = {
      email: 'test@mail.com',
      password: '123456',
      promo: 'PROMO'
    };
    await handleSubmit(fields);

    expect(baseParams.createUser).toHaveBeenCalled();
  });

  it('should login after successful registration', async () => {
    const mockData = { userInfo: { id: 123 } };
    jest
      .spyOn(helpers, 'asyncAttempt')
      .mockImplementation(
        async (fn: (...args: unknown[]) => unknown, ...args: unknown[]) => {
          await fn(...args);
          return [null, mockData];
        }
      );

    const handleSubmit = handleSubmitFactory(baseParams);

    const fields = {
      email: 'test@mail.com',
      password: '123456',
      promo: 'PROMO'
    };
    await handleSubmit(fields);

    expect(baseParams.login).toHaveBeenCalledWith({
      username: 'test@mail.com',
      password: '123456',
      nextPage: '/welcome',
      withAutoLogin: false
    });
  });

  it('should log registration action after successful registration', async () => {
    const mockData = { userInfo: { id: 123 } };
    jest
      .spyOn(helpers, 'asyncAttempt')
      .mockImplementation(
        async (fn: (...args: unknown[]) => unknown, ...args: unknown[]) => {
          await fn(...args);
          return [null, mockData];
        }
      );

    const handleSubmit = handleSubmitFactory(baseParams);

    const fields = {
      email: 'test@mail.com',
      password: '123456',
      promo: 'PROMO'
    };
    await handleSubmit(fields);

    expect(logAction).toHaveBeenCalledWith(
      LOG_ACTIONS.REGISTRATION_SUCCESS,
      expect.any(Object)
    );
  });

  it('handles generic registration error', async () => {
    const mockErrors = [
      {
        key: 'email',
        message: 'Invalid email',
        errorCode: 'ERR_CODE'
      }
    ];
    jest
      .spyOn(helpers, 'asyncAttempt')
      .mockImplementation(
        async (fn: (...args: unknown[]) => unknown, ...args: unknown[]) => {
          await fn(...args);
          return [mockErrors as unknown as helpers.AsyncError];
        }
      );

    const handleSubmit = handleSubmitFactory(baseParams);
    await handleSubmit({ email: 'bad' });

    expect(setFormErrors).toHaveBeenCalledWith({
      errors: mockErrors,
      setError: baseParams.setError,
      inputsFieldsMap: { phoneNumber: 'phone' }
    });
  });

  it('should go to phone-related step in case of registration error', async () => {
    const mockErrors = [
      {
        key: 'phoneNumber',
        message: 'Invalid phone number',
        errorCode: 'ERR_CODE'
      }
    ];
    jest.mocked(getAccountingError).mockReturnValue('Phone error');
    jest
      .spyOn(helpers, 'asyncAttempt')
      .mockImplementation(
        async (fn: (...args: unknown[]) => unknown, ...args: unknown[]) => {
          await fn(...args);
          return [mockErrors as unknown as helpers.AsyncError];
        }
      );

    const handleSubmit = handleSubmitFactory(baseParams);
    await handleSubmit({
      phone: {
        code: '+12',
        isoCode: '2',
        number: '123456789'
      }
    });

    expect(baseParams.onGoToStep).toHaveBeenCalledWith(
      expect.any(Object),
      2,
      mockErrors
    );
  });

  it('should setFormErrors method', async () => {
    const mockErrors = [
      {
        key: 'phoneNumber',
        message: 'Invalid phone number',
        errorCode: 'ERR_CODE'
      }
    ];
    jest.mocked(getAccountingError).mockReturnValue('Phone error');
    jest
      .spyOn(helpers, 'asyncAttempt')
      .mockImplementation(
        async (fn: (...args: unknown[]) => unknown, ...args: unknown[]) => {
          await fn(...args);
          return [mockErrors as unknown as helpers.AsyncError];
        }
      );

    const handleSubmit = handleSubmitFactory(baseParams);
    await handleSubmit({
      phone: {
        code: '+12',
        isoCode: '2',
        number: '123456789'
      }
    });

    expect(setFormErrors).toHaveBeenCalled();
  });
});
