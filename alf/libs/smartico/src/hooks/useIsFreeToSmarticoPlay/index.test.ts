import { renderHook } from '@testing-library/react';
import { useSettingsStore } from '@namespace/cms';
import { useDocumentsStatus, useUserStore } from '@namespace/user/src/store';
import { useIsFreeToSmarticoPlay } from './index';

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  useDocumentsStatus: jest.fn()
}));

describe('useIsFreeToSmarticoPlay', () => {
  it('should return true when user is verified and not restricted', () => {
    useSettingsStore.setState({
      otherSettings: {
        isFreeToPlayWithoutVerifiedDocs: true
      }
    });
    useUserStore.setState({
      accountStatuses: {
        isSuspendedUser: false,
        isAddictedUser: false,
        isBonusHunter: false
      }
    });

    (useDocumentsStatus as jest.Mock).mockReturnValue({
      verified: true
    });

    const { result } = renderHook(() => useIsFreeToSmarticoPlay());

    expect(result.current).toBe(true);
  });

  it('should return false when user is suspended', () => {
    useSettingsStore.setState({
      otherSettings: {
        isFreeToPlayWithoutVerifiedDocs: true
      }
    });
    useUserStore.setState({
      accountStatuses: {
        isSuspendedUser: true,
        isAddictedUser: false,
        isBonusHunter: false
      }
    });

    (useDocumentsStatus as jest.Mock).mockReturnValue({
      verified: true
    });

    const { result } = renderHook(() => useIsFreeToSmarticoPlay());

    expect(result.current).toBe(false);
  });

  it('should return true when user is not verified but free play is allowed', () => {
    useSettingsStore.setState({
      otherSettings: {
        isFreeToPlayWithoutVerifiedDocs: true
      }
    });
    useUserStore.setState({
      accountStatuses: {
        isSuspendedUser: false,
        isAddictedUser: false,
        isBonusHunter: false
      }
    });

    (useDocumentsStatus as jest.Mock).mockReturnValue({
      verified: false
    });

    const { result } = renderHook(() => useIsFreeToSmarticoPlay());

    expect(result.current).toBe(true);
  });

  it('should return false when user is not verified and free play is disabled', () => {
    useSettingsStore.setState({
      otherSettings: {
        isFreeToPlayWithoutVerifiedDocs: false
      }
    });
    useUserStore.setState({
      accountStatuses: {
        isSuspendedUser: false,
        isAddictedUser: false,
        isBonusHunter: false
      }
    });

    (useDocumentsStatus as jest.Mock).mockReturnValue({
      verified: false
    });

    const { result } = renderHook(() => useIsFreeToSmarticoPlay());

    expect(result.current).toBe(false);
  });
});
