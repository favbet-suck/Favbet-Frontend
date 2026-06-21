import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { useMatchPaths } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

const useLocationMock = useLocation as jest.Mock;

const baseLocation = {
  pathname: '/',
  search: '',
  hash: '',
  state: null,
  key: 'key',
  langFromPath: 'en'
};

describe('useMatchPaths', () => {
  it('returns the first matched path', () => {
    useLocationMock.mockReturnValue({
      ...baseLocation,
      pathname: '/sports'
    });

    const { result } = renderHook(() =>
      useMatchPaths(['/sports', '/games/:id'])
    );

    expect(result.current).toBe('/sports');
  });

  it('passes options to matchPath', () => {
    useLocationMock.mockReturnValue({
      ...baseLocation,
      pathname: '/sports/football'
    });

    const { result } = renderHook(() =>
      useMatchPaths(['/sports'], { end: false })
    );

    expect(result.current).toBe('/sports');
  });

  it('returns undefined when no paths are provided', () => {
    useLocationMock.mockReturnValue(baseLocation);

    const { result } = renderHook(() => useMatchPaths());

    expect(result.current).toBeUndefined();
  });

  it('returns undefined when no path matches', () => {
    useLocationMock.mockReturnValue({
      ...baseLocation,
      pathname: '/casino'
    });

    const { result } = renderHook(() =>
      useMatchPaths(['/sports', '/games/:id'])
    );

    expect(result.current).toBeUndefined();
  });
});
