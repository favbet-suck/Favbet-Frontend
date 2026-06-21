import { renderHook, waitFor } from '@testing-library/react';
import { changeUserPassword } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { useChangePassword } from './index';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((key) => key)
  }))
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(() => ({
    errorNotification: jest.fn(),
    successNotification: jest.fn()
  }))
}));

jest.mock('@namespace/user', () => ({
  changeUserPassword: jest.fn()
}));

describe('useChangePassword', () => {
  const mockReset = jest.fn();
  const mockSetValue = jest.fn();
  const mockSetError = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({ id: 123 });
  });

  it('should successfully change password', async () => {
    (changeUserPassword as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => useChangePassword());

    const fields = {
      currentPassword: 'oldpass123',
      newPassword: 'newpass123',
      repeatNewPassword: 'newpass123'
    };

    const methods = {
      reset: mockReset,
      setValue: mockSetValue,
      setError: mockSetError
    };

    await result.current.savePassword(fields, methods);

    await waitFor(() => {
      expect(changeUserPassword).toHaveBeenCalledWith({
        id: 123,
        oldPassword: 'oldpass123',
        newPassword: 'newpass123',
        confirmPassword: 'newpass123'
      });
      expect(mockReset).toHaveBeenCalled();
      expect(result.current.isFetching).toBe(false);
    });
  });

  it('should handle password change error', async () => {
    (changeUserPassword as jest.Mock).mockRejectedValue({
      errorCode: 'INVALID_PASSWORD'
    });

    const { result } = renderHook(() => useChangePassword());

    const fields = {
      currentPassword: 'wrongpass',
      newPassword: 'newpass123',
      repeatNewPassword: 'newpass123'
    };

    const methods = {
      reset: mockReset,
      setValue: mockSetValue,
      setError: mockSetError
    };

    await result.current.savePassword(fields, methods);

    await waitFor(() => {
      expect(mockSetValue).toHaveBeenCalledWith('currentPassword', '');
      expect(mockSetError).toHaveBeenCalledWith(
        'currentPassword',
        'required',
        'validators.requiredValidator'
      );
      expect(mockReset).not.toHaveBeenCalled();
      expect(result.current.isFetching).toBe(false);
    });
  });

  it('should work without methods provided', async () => {
    (changeUserPassword as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => useChangePassword());

    const fields = {
      currentPassword: 'oldpass123',
      newPassword: 'newpass123',
      repeatNewPassword: 'newpass123'
    };

    await expect(result.current.savePassword(fields)).resolves.not.toThrow();
  });
});
