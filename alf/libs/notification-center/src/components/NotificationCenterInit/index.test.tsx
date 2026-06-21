import { render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import {
  useNotificationsInitialData,
  useSubscribeSocketNCPopup,
  useSubscribeSocketNotifications,
  useUpdateMessagesCount
} from '../../hooks';
import { NotificationCenterInit } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../../hooks', () => ({
  useNotificationsInitialData: jest.fn(),
  useSubscribeSocketNCPopup: jest.fn(),
  useSubscribeSocketNotifications: jest.fn(),
  useUpdateMessagesCount: jest.fn()
}));

describe('NotificationCenterInit', () => {
  const useOtherSettingsMock = useOtherSettings as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns null when notification center is disabled', () => {
    useOtherSettingsMock.mockReturnValue({
      isNotificationCenterEnabled: false
    });

    const { container } = render(<NotificationCenterInit />);

    expect(container).toBeEmptyDOMElement();
    expect(useNotificationsInitialData).not.toHaveBeenCalled();
    expect(useSubscribeSocketNotifications).not.toHaveBeenCalled();
    expect(useSubscribeSocketNCPopup).not.toHaveBeenCalled();
    expect(useUpdateMessagesCount).not.toHaveBeenCalled();
  });

  it('invokes hooks when notification center is enabled', () => {
    useOtherSettingsMock.mockReturnValue({ isNotificationCenterEnabled: true });

    const { container } = render(<NotificationCenterInit />);

    expect(container).toBeEmptyDOMElement();
    expect(useNotificationsInitialData).toHaveBeenCalledTimes(1);
    expect(useSubscribeSocketNotifications).toHaveBeenCalledTimes(1);
    expect(useSubscribeSocketNCPopup).toHaveBeenCalledTimes(1);
    expect(useUpdateMessagesCount).toHaveBeenCalledTimes(1);
  });
});
