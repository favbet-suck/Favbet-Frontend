import { act, renderHook, waitFor } from '@testing-library/react';
import { asyncAttempt } from '@namespace/helpers';
import { useNotifications } from '@namespace/notifications';
import { useHistory, useMatchPath } from '@namespace/router';
import { getLobbyErrorMessage } from '../../../../utils/getLobbyErrorMessage';
import { useConfirmEmail } from './index';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useMatchPath: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    confirmEmail: '/confirm-email',
    home: '/home'
  })
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/user', () => ({
  confirmBlockedEmailChange: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn()
}));

jest.mock('../../../../utils/getLobbyErrorMessage', () => ({
  getLobbyErrorMessage: jest.fn()
}));

describe('useConfirmEmail', () => {
  const pushMock = jest.fn();
  const errorNotificationMock = jest.fn();

  beforeEach(() => {
    useHistory.mockReturnValue({ push: pushMock });
    useMatchPath.mockReturnValue({ token: 'mock-token' });
    useNotifications.mockReturnValue({
      errorNotification: errorNotificationMock
    });
  });

  it('should confirm email successfully and set isConfirmed to true', async () => {
    asyncAttempt.mockResolvedValue([null]);

    const { result } = renderHook(() => useConfirmEmail());

    await waitFor(() => {
      expect(result.current.isConfirmed).toEqual(true);
    });
  });

  it('should show error notification and redirect on error', async () => {
    const error = { errorCode: 'EMAIL_ALREADY_CONFIRMED' };
    asyncAttempt.mockResolvedValue([error]);
    getLobbyErrorMessage.mockReturnValue('translated-message');

    renderHook(() => useConfirmEmail());

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith('/home');
    });

    expect(errorNotificationMock).toHaveBeenCalledWith('translated-message');
  });

  it('should return onClose function that redirects to home', () => {
    const { result } = renderHook(() => useConfirmEmail());

    act(() => {
      result.current.onClose();
    });

    expect(pushMock).toHaveBeenCalledWith('/home');
  });
});
