import { renderHook } from '@testing-library/react';
import { formatAsUriParameters } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { DEMO_MODE, REAL_MODE } from '../../constants';
import { usePlayModeQuery } from './index';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  formatAsUriParameters: jest.fn()
}));

const mockReplace = jest.fn();
const mockPathname = '/test/path';

describe('usePlayModeQuery', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useHistory.mockReturnValue({ replace: mockReplace });
    jest.mocked(useLocation).mockReturnValue({
      pathname: mockPathname,
      langFromPath: 'en',
      state: null,
      key: 'test-key',
      search: '',
      hash: ''
    });
    useSearchParams.mockReturnValue({ playMode: DEMO_MODE });
    jest
      .mocked(formatAsUriParameters)
      .mockReturnValue('param1=value1&param2=value2');
  });

  it('should return a function that updates play mode', () => {
    const { result } = renderHook(() => usePlayModeQuery());

    expect(typeof result.current).toBe('function');
  });

  it('should not update URL when current play mode is the same as new mode', () => {
    useSearchParams.mockReturnValue({ playMode: REAL_MODE });

    const { result } = renderHook(() => usePlayModeQuery());
    const updatePlayMode = result.current;

    updatePlayMode(REAL_MODE);

    expect(mockReplace).not.toHaveBeenCalled();
  });

  it('should update URL to include playMode parameter when switching', () => {
    useSearchParams.mockReturnValue({ playMode: DEMO_MODE });
    jest
      .mocked(formatAsUriParameters)
      .mockReturnValue('playMode=real&other=param');

    const { result } = renderHook(() => usePlayModeQuery());
    const updatePlayMode = result.current;

    updatePlayMode(REAL_MODE);

    expect(formatAsUriParameters).toHaveBeenCalledWith({ playMode: REAL_MODE });
    expect(mockReplace).toHaveBeenCalledWith(
      '/test/path?playMode=real&other=param'
    );
  });

  it('should preserve other URL parameters when updating play mode', () => {
    useSearchParams.mockReturnValue({
      playMode: DEMO_MODE,
      category: 'slots',
      provider: 'netent'
    });
    jest
      .mocked(formatAsUriParameters)
      .mockReturnValue('playMode=real&category=slots&provider=netent');

    const { result } = renderHook(() => usePlayModeQuery());
    const updatePlayMode = result.current;

    updatePlayMode(REAL_MODE);

    expect(formatAsUriParameters).toHaveBeenCalledWith({
      category: 'slots',
      provider: 'netent',
      playMode: REAL_MODE
    });
    expect(mockReplace).toHaveBeenCalledWith(
      '/test/path?playMode=real&category=slots&provider=netent'
    );
  });
});
