import { act, renderHook } from '@testing-library/react';
import { deviceActions, useDeviceStore } from '../../store';
import { detectOrientation } from '../../utils/detectOrientation';
import { updatePageType } from '../../utils/updatePageType';
import { useScreenSize } from '../useScreenSize';
import { useUpdateDeviceStore } from './index';

jest.mock('../../store', () => ({
  useDeviceStore: jest.fn(),
  deviceActions: {
    SET_DEVICE: jest.fn()
  }
}));

jest.mock('../../utils/detectOrientation', () => ({
  detectOrientation: jest.fn()
}));

jest.mock('../../utils/updatePageType', () => ({
  updatePageType: jest.fn()
}));

jest.mock('../useScreenSize', () => ({
  useScreenSize: jest.fn()
}));

describe('@device/hooks/updateDeviceStore', () => {
  const mockDevice = { isMobile: false, isTablet: false, isDesktop: true };

  beforeEach(() => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue(mockDevice);
    (useScreenSize as jest.Mock).mockReturnValue('desktop');
    (detectOrientation as jest.Mock).mockReturnValue({
      isLandscape: true,
      isPortrait: false
    });
    (updatePageType as jest.Mock).mockReturnValue({ pageType: 'desktop' });
  });

  it('should update device state on orientation change', () => {
    renderHook(() => useUpdateDeviceStore());
    act(() => {
      window.dispatchEvent(new Event('orientationchange'));
    });
    expect(detectOrientation).toHaveBeenCalled();
  });

  it('should update device state on screen size change', () => {
    const { rerender } = renderHook(() => useUpdateDeviceStore());

    act(() => {
      (useScreenSize as jest.Mock).mockReturnValue('mobile');
      rerender();
    });
    expect(updatePageType).toHaveBeenCalledWith('mobile');
  });

  it('should call SET_DEVICE with updated device state', () => {
    renderHook(() => useUpdateDeviceStore());
    act(() => {
      (useScreenSize as jest.Mock).mockReturnValue('tablet');
    });
    expect(deviceActions.SET_DEVICE).toHaveBeenCalled();
  });
});
