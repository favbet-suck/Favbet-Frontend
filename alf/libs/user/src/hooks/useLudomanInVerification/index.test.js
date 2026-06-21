import { renderHook } from '@testing-library/react';
import { useUserStore } from '../../store';
import { useLudomanInVerification } from './index';

const withLudomanStatusSetup = (value, hookProps) => {
  useUserStore.setState({
    accountStatuses: { isLudomanInVerification: value }
  });

  return renderHook(() => useLudomanInVerification(hookProps));
};

const mockOpenNotification = jest.fn();
const mockCloseNotification = jest.fn();

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: jest.fn((f) => f()),
  useCallback: jest.fn((fn) => fn)
}));

jest.mock('@namespace/notifications/src/hooks/useNotifications', () => ({
  useNotifications: jest.fn(() => ({
    customNotification: ({ isShown }) =>
      typeof isShown === 'boolean' && !isShown
        ? mockCloseNotification()
        : mockOpenNotification()
  }))
}));

jest.mock('@namespace/notifications/src/constants', () => ({
  NOTIFICATION_TYPES: {}
}));

describe('user/src/hooks/useLudomanInVerification', () => {
  it('with isInit = "true" and isLudomanInVerification = "true"', () => {
    withLudomanStatusSetup(true, true);

    expect(mockOpenNotification).toHaveBeenCalledTimes(1);
    expect(mockCloseNotification).not.toHaveBeenCalled();
  });

  it('with isLudomanInVerification = "true"', () => {
    const { result } = withLudomanStatusSetup(true);

    result.current.showNotification();

    expect(mockOpenNotification).toHaveBeenCalledTimes(1);
    expect(mockCloseNotification).not.toHaveBeenCalled();
  });

  it('with isLudomanInVerification = "false"', () => {
    const { result } = withLudomanStatusSetup(false);

    result.current.showNotification();

    expect(mockOpenNotification).not.toHaveBeenCalled();
    expect(mockCloseNotification).not.toHaveBeenCalled();
  });
});
