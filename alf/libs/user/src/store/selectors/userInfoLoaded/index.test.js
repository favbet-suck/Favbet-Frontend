import { renderHook } from '@testing-library/react';
import { USER_ROLES } from '../../../constants';
import { useUserStore } from '../../store';
import { useUserInfoLoaded } from './index';

describe('useUserInfoLoaded', () => {
  beforeEach(() => {
    useUserStore.setState({
      userInfoLoaded: true,
      role: USER_ROLES.GUEST
    });
  });

  it('should return correct userInfoLoaded and isGuest values', () => {
    const { result } = renderHook(() => useUserInfoLoaded());

    expect(result.current.userInfoLoaded).toBe(true);
    expect(result.current.isLoggedIn).toBe(false);
  });
});
