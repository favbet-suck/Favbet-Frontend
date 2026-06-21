import { fireEvent, render, waitFor } from '@testing-library/react';
import { useGoogleLogin } from '@namespace/auth';
import { userActions } from '@namespace/user/src/store';
import { GoogleLoginButton } from '.';

jest.mock('@namespace/auth', () => ({
  useGoogleLogin: jest.fn(),
  AUTH_VIA_SOCIAL_AUTH_TYPES: {
    REGISTRATION: 'REGISTRATION',
    SIGN_IN: 'SIGN_IN'
  },
  AUTH_VIA_SOCIAL_TYPES: {
    GOOGLE: 'GOOGLE'
  }
}));

jest.mock('react-hook-form', () => ({
  useWatch: jest.fn()
}));

const renderComponent = (props = {}) =>
  render(<GoogleLoginButton {...props} />);

beforeEach(() => {
  jest.clearAllMocks();
});

describe('GoogleLoginButton', () => {
  it('renders button with correct text', () => {
    const { getByText } = renderComponent();
    const result = getByText('web.login.socialmedia.google').textContent;
    const expected = 'web.login.socialmedia.google';

    expect(result).toBe(expected);
  });

  it('calls onValidate and googleLogin if valid', async () => {
    const mockLogin = jest.fn();
    useGoogleLogin.mockReturnValue(mockLogin);

    const onValidate = jest.fn().mockResolvedValue(true);
    const { getByRole } = renderComponent({ onValidate });

    fireEvent.click(getByRole('button'));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledTimes(1);
    });
  });

  it('calls onValidate but not googleLogin if invalid', async () => {
    const mockLogin = jest.fn();
    useGoogleLogin.mockReturnValue(mockLogin);

    const onValidate = jest.fn().mockResolvedValue(false);
    const { getByRole } = renderComponent({ onValidate });

    fireEvent.click(getByRole('button'));

    await waitFor(() => {
      expect(mockLogin).not.toHaveBeenCalled();
    });
  });

  it('calls onSuccess when login succeeds', async () => {
    const mockOnSuccess = jest.fn();
    const mockData = { user: 'test-user' };

    useGoogleLogin.mockImplementation(
      ({ onSuccess }) =>
        () =>
          onSuccess({ access_token: 'token' })
    );

    userActions.AUTH_VIA_SOCIAL.mockResolvedValue({
      status: 'success',
      data: mockData
    });

    const { getByRole } = renderComponent({ onSuccess: mockOnSuccess });

    fireEvent.click(getByRole('button'));

    await waitFor(() => {
      const expected = mockData;

      expect(mockOnSuccess).toHaveBeenCalledWith(expected);
    });
  });

  it('calls onError when login fails', async () => {
    const onError = jest.fn();
    const mockError = { status: 'error', message: 'failure' };

    useGoogleLogin.mockImplementation(({ onSuccess }) => {
      return () => onSuccess({ access_token: 'token' });
    });

    userActions.AUTH_VIA_SOCIAL.mockResolvedValue(mockError);

    const { getByRole } = renderComponent({ onError });

    fireEvent.click(getByRole('button'));

    await waitFor(() => {
      const expected = mockError;

      expect(onError).toHaveBeenNthCalledWith(1, expected);
    });
  });

  it('does not call onError when user cancels (popup_closed_by_user)', async () => {
    const onError = jest.fn();

    useGoogleLogin.mockImplementation(
      ({ onError: hookError }) =>
        () =>
          hookError({ error: 'popup_closed_by_user' })
    );

    const { getByRole } = renderComponent({ onError });

    fireEvent.click(getByRole('button'));

    await waitFor(() => {
      expect(onError).not.toHaveBeenCalled();
    });
  });
});
