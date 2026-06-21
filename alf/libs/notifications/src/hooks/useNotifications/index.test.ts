import { act, renderHook } from '@testing-library/react';
import { useGetThemeConfig } from '@namespace/themes';
import {
  DEFAULT_NOTIFICATION_TYPES,
  NOTIFICATION_TYPES
} from '../../constants';
import { notificationsActions } from '../../store';
import { useNotifications } from './index';

jest.mock('@namespace/themes', () => ({
  useGetThemeConfig: jest.fn()
}));

jest.mock('../../store', () => ({
  notificationsActions: {
    setToast: jest.fn(),
    addNotification: jest.fn()
  }
}));

describe('useNotifications', () => {
  const mockSetToast = notificationsActions.setToast as jest.Mock;
  const mockAddNotification = notificationsActions.addNotification as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    (useGetThemeConfig as jest.Mock).mockReturnValue({ timeout: 3000 });
  });

  it('should call setToast with success type', () => {
    const { result } = renderHook(() => useNotifications());

    act(() => {
      result.current.successNotification('Success message');
    });

    expect(mockSetToast).toHaveBeenCalledWith({
      notificationType: DEFAULT_NOTIFICATION_TYPES.SUCCESS,
      timeout: 3000,
      message: 'Success message'
    });
  });

  it('should call setToast with error type', () => {
    const { result } = renderHook(() => useNotifications());

    act(() => {
      result.current.errorNotification('Error occurred');
    });

    expect(mockSetToast).toHaveBeenCalledWith({
      notificationType: DEFAULT_NOTIFICATION_TYPES.ERROR,
      timeout: 3000,
      message: 'Error occurred'
    });
  });

  it('should call setToast with info type', () => {
    const { result } = renderHook(() => useNotifications());

    act(() => {
      result.current.infoNotification('Some info');
    });

    expect(mockSetToast).toHaveBeenCalledWith({
      notificationType: DEFAULT_NOTIFICATION_TYPES.INFO,
      timeout: 3000,
      message: 'Some info'
    });
  });

  it('should call setToast with warning type', () => {
    const { result } = renderHook(() => useNotifications());

    act(() => {
      result.current.warningNotification('Warning message');
    });

    expect(mockSetToast).toHaveBeenCalledWith({
      notificationType: DEFAULT_NOTIFICATION_TYPES.WARNING,
      timeout: 3000,
      message: 'Warning message'
    });
  });

  it('should call addNotification with given data for custom notification', () => {
    const { result } = renderHook(() => useNotifications());
    const data = {
      notificationProps: {
        message: 'Custom message'
      },
      notificationType: NOTIFICATION_TYPES.DATE_OF_BIRTH,
      timeout: 1000
    };

    act(() => {
      result.current.customNotification(data);
    });

    expect(mockAddNotification).toHaveBeenCalledWith(data);
  });
});
