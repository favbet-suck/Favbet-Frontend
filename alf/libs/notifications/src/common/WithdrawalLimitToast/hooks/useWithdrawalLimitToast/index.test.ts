import { act, renderHook } from '@testing-library/react';
// eslint-disable-next-line @alf/loop-deps
import { useStatuses } from '@namespace/account/src/hooks/useStatuses';
import { useGeneralRoutes } from '@namespace/cms';
import { useNavigate } from '@namespace/router';
import { NOTIFICATION_TYPES } from '../../../../constants';
import { useWithdrawalLimitToast } from './index';

jest.mock('@namespace/account/src/hooks/useStatuses', () => ({
  useStatuses: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useNavigate: jest.fn()
}));

let mockRemoveNotification: jest.Mock;
jest.mock('../../../../store', () => {
  mockRemoveNotification = jest.fn();
  return {
    notificationsActions: {
      removeNotification: mockRemoveNotification
    }
  };
});

describe('useWithdrawalLimitToast', () => {
  const mockNavigate = jest.fn();
  const mockProfilePage = '/profile';

  beforeEach(() => {
    (useStatuses as jest.Mock).mockReturnValue({
      isPassportInVerification: true
    });
    useGeneralRoutes.mockReturnValue({ profilePage: mockProfilePage });
    useNavigate.mockReturnValue(mockNavigate);
  });

  it('should return isPassportInVerification from useStatuses', () => {
    const { result } = renderHook(() => useWithdrawalLimitToast());

    expect(result.current.isPassportInVerification).toEqual(true);
  });

  it('should call removeNotification when onClick is triggered', () => {
    const { result } = renderHook(() => useWithdrawalLimitToast());

    act(() => {
      result.current.onClick();
    });

    expect(mockRemoveNotification).toHaveBeenCalledWith(
      NOTIFICATION_TYPES.WITHDRAWAL_LIMIT
    );
  });

  it('should call navigate when onClick is triggered', () => {
    const { result } = renderHook(() => useWithdrawalLimitToast());

    act(() => {
      result.current.onClick();
    });

    expect(mockNavigate).toHaveBeenCalledWith(mockProfilePage);
  });
});
