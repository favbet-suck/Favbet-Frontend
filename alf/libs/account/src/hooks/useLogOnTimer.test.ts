import { renderHook } from '@testing-library/react';
import {
  COOKIES_KEYS,
  getCookie,
  removeCookie,
  setCookie,
  useAnimationFrame
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useLogOnTimer } from './useLogOnTimer';

jest.mock('@namespace/helpers', () => ({
  COOKIES_KEYS: {
    LOG_ON: 'logOn'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'translationKeysShow'
  },
  getCookie: jest.fn(),
  removeCookie: jest.fn(),
  setCookie: jest.fn(),
  useAnimationFrame: jest.fn(),
  getSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  invertObjectSafely: jest.fn((obj) => {
    const inverted: Record<string, string> = {};
    Object.entries(obj).forEach(([key, value]) => {
      inverted[value as string] = key;
    });
    return inverted;
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

describe('useLogOnTimer', () => {
  const mockGetDateTime = jest.fn();
  const mockDiff = jest.fn();
  const mockToFormat = jest.fn();
  const mockToMillis = jest.fn();

  const mockF = {
    getFormats: jest.fn(() => ({
      FULL_TIME: 'HH:mm:ss'
    })),
    getDateTime: mockGetDateTime
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({ id: 0 });

    (useI18n as jest.Mock).mockReturnValue({ f: mockF });
    (getCookie as jest.Mock).mockReturnValue(null);

    mockGetDateTime.mockReturnValue({
      diff: mockDiff,
      toMillis: mockToMillis
    });

    mockDiff.mockReturnValue({
      toFormat: mockToFormat
    });

    mockToFormat.mockReturnValue('00:15:30');
    mockToMillis.mockReturnValue(1234567890);
  });

  it('should return empty string initially', () => {
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    const { result } = renderHook(() => useLogOnTimer());

    expect(result.current).toBe('');
  });

  it('should set cookie when userId is set and cookie does not exist', () => {
    useUserStore.setState({ id: 123 });
    (getCookie as jest.Mock).mockReturnValue(null);
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    renderHook(() => useLogOnTimer());

    expect(setCookie).toHaveBeenCalledWith(COOKIES_KEYS.LOG_ON, '1234567890', {
      expires: 30
    });
  });

  it('should not set cookie when userId is set and cookie already exists', () => {
    useUserStore.setState({ id: 123 });
    (getCookie as jest.Mock).mockReturnValue('1234567890');
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    renderHook(() => useLogOnTimer());

    expect(setCookie).not.toHaveBeenCalled();
  });

  it('should remove cookie when userId is not set', () => {
    useUserStore.setState({ id: 0 });
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    renderHook(() => useLogOnTimer());

    expect(removeCookie).toHaveBeenCalledWith(COOKIES_KEYS.LOG_ON);
  });

  it('should calculate time diff from session start', () => {
    const animationFrameCallback = jest.fn();
    (useAnimationFrame as jest.Mock).mockImplementation((callback) => {
      animationFrameCallback.mockImplementation(callback);
    });

    (getCookie as jest.Mock).mockReturnValue('1234567000');
    mockGetDateTime.mockImplementation((options) => {
      if (options?.date) {
        return {
          diff: mockDiff
        };
      }
      return {
        diff: mockDiff,
        toMillis: mockToMillis
      };
    });

    renderHook(() => useLogOnTimer());

    animationFrameCallback();

    expect(getCookie).toHaveBeenCalledWith(COOKIES_KEYS.LOG_ON);
    expect(mockGetDateTime).toHaveBeenCalledWith({ date: 1234567000 });
  });

  it('should update time state when timeDiff is available', () => {
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    (getCookie as jest.Mock).mockReturnValue('1234567000');
    mockToFormat.mockReturnValue('00:15:30');

    renderHook(() => useLogOnTimer());

    expect(useAnimationFrame).toHaveBeenCalled();
  });

  it('should set time to empty string when sessionStartTime is invalid', () => {
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    (getCookie as jest.Mock).mockReturnValue('invalid');
    mockGetDateTime.mockReturnValue(null);

    const { result } = renderHook(() => useLogOnTimer());

    expect(result.current).toBe('');
  });

  it('should use 1000ms interval for animation frame', () => {
    renderHook(() => useLogOnTimer());

    expect(useAnimationFrame).toHaveBeenCalledWith(expect.any(Function), 1000);
  });

  it('should handle when getCookie returns null', () => {
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    (getCookie as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() => useLogOnTimer());

    expect(result.current).toBe('');
  });

  it('should update cookie setup when userId changes', () => {
    (useAnimationFrame as jest.Mock).mockImplementation(() => {});

    const { rerender } = renderHook(() => useLogOnTimer());

    expect(removeCookie).toHaveBeenCalledWith(COOKIES_KEYS.LOG_ON);

    useUserStore.setState({ id: 456 });
    (getCookie as jest.Mock).mockReturnValue(null);

    rerender();

    expect(setCookie).toHaveBeenCalledWith(COOKIES_KEYS.LOG_ON, '1234567890', {
      expires: 30
    });
  });
});
