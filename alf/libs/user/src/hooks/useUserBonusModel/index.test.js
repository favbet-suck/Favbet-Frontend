import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common/src/constants';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useHistory } from '@namespace/router';
import addUserToBonusModel from '../../api/addUserToBonusModel';
import { USER_ROLES } from '../../constants';
import { useUserStore } from '../../store';
import { useUserBonusModel } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: jest.fn((fn) => fn())
}));

jest.mock('@namespace/notifications/src/hooks/useNotifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(),
  useLocation: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('../../api/addUserToBonusModel', () => jest.fn());

describe('useUserBonusModel', () => {
  let mockErrorNotification;
  let mockSuccessNotification;
  let mockPush;
  let mockT;

  beforeEach(() => {
    mockErrorNotification = jest.fn();
    mockSuccessNotification = jest.fn();
    mockPush = jest.fn();
    mockT = jest.fn((key) => key);

    useNotifications.mockReturnValue({
      errorNotification: mockErrorNotification,
      successNotification: mockSuccessNotification
    });

    useI18n.mockReturnValue({ t: mockT });
    useLocation.mockReturnValue({ pathname: '/current-path' });
    useHistory.mockReturnValue({ push: mockPush });
    useGeneralRoutes.mockReturnValue({ login: '/login' });
  });

  it('should add a user to a bonus model and show a success notification on success', async () => {
    const userId = 123;

    useUserStore.setState({ id: userId, role: USER_ROLES.USER });
    addUserToBonusModel.mockResolvedValue({ response: true });

    renderHook(() => useUserBonusModel());

    expect(window.AddUserBonusModel).toBeDefined();

    await window.AddUserBonusModel(456);

    expect(addUserToBonusModel).toHaveBeenCalledWith({
      userId,
      bonusModelId: 456
    });
    expect(mockSuccessNotification).toHaveBeenCalledWith(
      'user.bonusModel.success'
    );
    expect(mockErrorNotification).not.toHaveBeenCalled();
  });

  it('should redirect to login if the user is not a regular user', async () => {
    useUserStore.setState({ id: 123, role: 'ADMIN' });

    renderHook(() => useUserBonusModel());

    await window.AddUserBonusModel(456);

    expect(mockPush).toHaveBeenCalledWith(
      `/login?${REDIRECT_PARAM}/current-path`
    );
    expect(addUserToBonusModel).not.toHaveBeenCalled();
  });
});
