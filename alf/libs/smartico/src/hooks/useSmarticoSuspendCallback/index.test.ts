import { act, renderHook } from '@testing-library/react';
import { useNativeAppStore } from '@namespace/native-app';
import { useSmarticoSuspendCallback } from './index';

jest.mock('@namespace/native-app', () => ({
  useNativeAppStore: jest.fn()
}));

describe('useSmarticoSuspendCallback', () => {
  const mockSuspendPopups = jest.fn();
  const mockSuspendInbox = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      nativeAppConfig: {}
    });

    // eslint-disable-next-line no-underscore-dangle
    (
      window as unknown as {
        _smartico: { suspendPopups: jest.Mock; suspendInbox: jest.Mock };
      }
    )._smartico = {
      suspendPopups: mockSuspendPopups,
      suspendInbox: mockSuspendInbox
    };
  });

  it('should call smartico methods with provided values when native config is disabled', () => {
    const { result } = renderHook(() => useSmarticoSuspendCallback());

    act(() => {
      result.current(true, false);
    });

    expect(mockSuspendPopups).toHaveBeenCalledWith(true);
    expect(mockSuspendInbox).toHaveBeenCalledWith(false);
  });

  it('should use native config values when they are true', () => {
    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      nativeAppConfig: {
        smartico: {
          suspendPopups: true,
          suspendInbox: true
        }
      }
    });

    const { result } = renderHook(() => useSmarticoSuspendCallback());

    act(() => {
      result.current(false, false);
    });

    expect(mockSuspendPopups).toHaveBeenCalledWith(true);
    expect(mockSuspendInbox).toHaveBeenCalledWith(true);
  });

  it('should prioritize native config over provided values', () => {
    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      nativeAppConfig: {
        smartico: {
          suspendPopups: true,
          suspendInbox: false
        }
      }
    });

    const { result } = renderHook(() => useSmarticoSuspendCallback());

    act(() => {
      result.current(false, true);
    });

    expect(mockSuspendPopups).toHaveBeenCalledWith(true);
    expect(mockSuspendInbox).toHaveBeenCalledWith(true);
  });

  it('should handle missing smartico config', () => {
    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      nativeAppConfig: {}
    });

    const { result } = renderHook(() => useSmarticoSuspendCallback());

    act(() => {
      result.current(true, true);
    });

    expect(mockSuspendPopups).toHaveBeenCalledWith(true);
    expect(mockSuspendInbox).toHaveBeenCalledWith(true);
  });

  it('should not throw when smartico is not available on window', () => {
    const { result } = renderHook(() => useSmarticoSuspendCallback());

    expect(() => {
      act(() => {
        result.current(true, false);
      });
    }).not.toThrow();
  });

  it('should not throw when smartico methods are not available', () => {
    const { result } = renderHook(() => useSmarticoSuspendCallback());

    expect(() => {
      act(() => {
        result.current(true, false);
      });
    }).not.toThrow();
  });
});
