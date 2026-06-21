import { renderHook } from '@testing-library/react';
import { userActions, useUserStore } from '../../store';
import { useConfigureWallets } from './index';

const { CONFIGURE_WALLETS } = jest.mocked(userActions);

describe('useConfigureWallets', () => {
  beforeEach(() => {
    CONFIGURE_WALLETS.mockReset();
  });

  it('should call CONFIGURE_WALLETS if user id exists', () => {
    useUserStore.setState({ id: 123 });

    renderHook(() => useConfigureWallets());

    expect(CONFIGURE_WALLETS).toHaveBeenCalled();
  });

  it('should not call CONFIGURE_WALLETS if user id does not exist', () => {
    useUserStore.setState({ id: null });

    renderHook(() => useConfigureWallets());

    expect(CONFIGURE_WALLETS).not.toHaveBeenCalled();
  });
});
