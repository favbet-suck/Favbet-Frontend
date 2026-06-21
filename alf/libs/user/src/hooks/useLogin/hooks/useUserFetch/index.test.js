import { act, renderHook } from '@testing-library/react';
import { USER_ROLES } from '../../../../constants';
import { userActions, useUserStore } from '../../../../store';
import { useUserFetch } from '.';

const { FETCH_USER_DATA } = jest.mocked(userActions);

describe('libs/user/src/hooks/useLogin/hooks/useUserFetch', () => {
  const onSuccessMock = jest.fn();

  beforeEach(() => {
    FETCH_USER_DATA.mockReturnValue({});
    useUserStore.setState({ role: USER_ROLES.GUEST });
  });

  const renderUseUserFetch = () =>
    renderHook(() => useUserFetch({ onSuccess: onSuccessMock }));

  describe('handleFetch', () => {
    it('should call FETCH_USER_DATA when fetch is triggered', async () => {
      const { result } = renderUseUserFetch();

      await act(async () => {
        await result.current.fetch();
      });

      expect(FETCH_USER_DATA).toHaveBeenCalled();
    });
  });

  describe('onSuccess callback', () => {
    it('should call onSuccess when user role is USER', async () => {
      FETCH_USER_DATA.mockReturnValue({ id: 123 });

      const { result, rerender } = renderUseUserFetch();

      await act(async () => {
        await result.current.fetch();
      });

      useUserStore.setState({ role: USER_ROLES.USER });

      rerender();

      expect(onSuccessMock).toHaveBeenCalledWith({ userId: 123 });
    });
  });
});
