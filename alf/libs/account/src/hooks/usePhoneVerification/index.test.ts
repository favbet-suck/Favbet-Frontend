import { renderHook, waitFor } from '@testing-library/react';
import { checkPhoneAdvanced } from '@alf/validators';
import { asyncAttempt } from '@namespace/helpers';
import { userActions } from '@namespace/user/src/store';
import usePhoneVerification from './index';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((key) => key),
    f: {
      getDateTime: jest.fn(() => ({ ts: Date.now() }))
    }
  }))
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(() => ({
    errorNotification: jest.fn(),
    successNotification: jest.fn()
  }))
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({
    showPhoneVerificationNotification: true
  }))
}));

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  getDurationFromMillis: jest.fn(() => '00:05:00'),
  invertObjectSafely: jest.fn((obj) => obj)
}));

jest.mock('@alf/validators', () => ({
  checkPhoneAdvanced: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  userActions: {
    PHONE_VERIFY: jest.fn(),
    PHONE_CONFIRM: jest.fn()
  }
}));

jest.mock('../useCountdown', () => ({
  __esModule: true,
  default: jest.fn(() => ({ time: 0, isCompleted: false }))
}));

const { PHONE_VERIFY, PHONE_CONFIRM } = jest.mocked(userActions);

describe('usePhoneVerification', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (asyncAttempt as jest.Mock).mockImplementation((fn, ...args) =>
      Promise.resolve(fn(...args))
        .then((res) => [null, res])
        .catch((err) => [err, null])
    );
  });

  it('should successfully verify phone number', async () => {
    (checkPhoneAdvanced as jest.Mock).mockResolvedValue({});
    (PHONE_VERIFY as jest.Mock).mockResolvedValue({
      data: {
        phoneVerificationTtl: 300,
        sessionId: 'test-session-id'
      }
    });

    const { result } = renderHook(() => usePhoneVerification());

    await result.current.verify({ phoneNumber: '+380501234567' });

    await waitFor(() => {
      expect(PHONE_VERIFY).toHaveBeenCalledWith({
        phoneNumber: '+380501234567'
      });
      expect(result.current.isVerifying).toBe(true);
    });
  });

  it('should handle phone verification error', async () => {
    (checkPhoneAdvanced as jest.Mock).mockResolvedValue({});
    (PHONE_VERIFY as jest.Mock).mockRejectedValue({
      code: 'VERIFICATION_ERROR',
      message: 'Error'
    });

    const { result } = renderHook(() => usePhoneVerification());

    await expect(
      result.current.verify({ phoneNumber: '+380501234567' })
    ).rejects.toEqual({
      code: 'VERIFICATION_ERROR',
      message: 'Error'
    });
  });

  it('should successfully confirm verification code', async () => {
    (PHONE_CONFIRM as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => usePhoneVerification());

    await result.current.confirm({
      code: '1234',
      phone: '+380501234567'
    });

    await waitFor(() => {
      expect(PHONE_CONFIRM).toHaveBeenCalledWith({
        confirmCode: '1234',
        sessionId: undefined,
        phone: '+380501234567'
      });
      expect(result.current.isVerifying).toBe(false);
    });
  });

  it('should handle confirmation error', async () => {
    (PHONE_CONFIRM as jest.Mock).mockRejectedValue({
      code: 'INVALID_CODE',
      message: 'Invalid code'
    });

    const { result } = renderHook(() => usePhoneVerification());

    await expect(
      result.current.confirm({
        code: 'wrong',
        phone: '+380501234567'
      })
    ).rejects.toEqual({
      code: 'INVALID_CODE',
      message: 'Invalid code'
    });
  });

  it('should cancel verification', () => {
    const { result } = renderHook(() => usePhoneVerification());

    result.current.cancel();

    expect(result.current.isVerifying).toBe(false);
  });

  it('should skip phone check when shouldSkipPhonecheck is true', async () => {
    (PHONE_VERIFY as jest.Mock).mockResolvedValue({
      data: {
        phoneVerificationTtl: 300,
        sessionId: 'test-session-id'
      }
    });

    const { result } = renderHook(() => usePhoneVerification());

    await result.current.verify(
      { phoneNumber: '+380501234567' },
      { shouldSkipPhonecheck: true }
    );

    expect(checkPhoneAdvanced).not.toHaveBeenCalled();
    expect(PHONE_VERIFY).toHaveBeenCalled();
  });
});
