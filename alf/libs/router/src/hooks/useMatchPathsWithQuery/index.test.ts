import { matchPath } from 'react-router';
import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { useUrlParamManager } from '../useUrlParamManager';
import { useMatchPathsWithQuery } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('react-router', () => ({
  matchPath: jest.fn()
}));

jest.mock('../useUrlParamManager', () => ({
  useUrlParamManager: jest.fn()
}));

describe('useMatchPathsWithQuery', () => {
  const mockGetParam = jest.fn();
  const casinoPathname = '/casino/show-game/3-oaks/sun-of-egypt-3';
  const casinoPathPattern = '/:casinoType/show-game/:provider/:gameName/';

  beforeEach(() => {
    (useLocation as jest.Mock).mockReturnValue({ pathname: casinoPathname });
    (matchPath as jest.Mock).mockReturnValue({ params: {} });
    (useUrlParamManager as jest.Mock).mockReturnValue({
      getParam: mockGetParam
    });
  });

  it('should return false when no routes match', () => {
    (matchPath as jest.Mock).mockReturnValue(null);
    const { result } = renderHook(() =>
      useMatchPathsWithQuery([{ path: casinoPathname }])
    );

    expect(result.current).toBe(false);
  });

  it('should return true when path matches excluded route', () => {
    const { result } = renderHook(() =>
      useMatchPathsWithQuery([{ path: casinoPathname }])
    );

    expect(result.current).toBe(true);
  });

  it('should return true when path and query parameters match', () => {
    mockGetParam.mockImplementation((key, source) =>
      key === 'playMode' && source === 'query' ? 'real' : undefined
    );

    const { result } = renderHook(() =>
      useMatchPathsWithQuery([
        { path: casinoPathPattern, query: { playMode: 'real' } }
      ])
    );

    expect(result.current).toBe(true);
  });

  it('should return false when path matches but query parameters do not', () => {
    mockGetParam.mockImplementation((key, source) =>
      key === 'playMode' && source === 'query' ? 'real' : undefined
    );

    const { result } = renderHook(() =>
      useMatchPathsWithQuery([
        { path: casinoPathPattern, query: { disableMode: 'none' } }
      ])
    );

    expect(result.current).toBe(false);
  });

  it('should return true when path matches and no query is specified', () => {
    const { result } = renderHook(() =>
      useMatchPathsWithQuery([{ path: casinoPathPattern }])
    );

    expect(result.current).toBe(true);
  });

  it('should return true when hash value matches query parameter', () => {
    mockGetParam.mockImplementation((key, source) =>
      key === 'playMode' && source === 'hash' ? 'real' : undefined
    );

    const { result } = renderHook(() =>
      useMatchPathsWithQuery([
        { path: casinoPathPattern, query: { playMode: 'real' } }
      ])
    );

    expect(result.current).toBe(true);
  });

  it('should return true when hash matches key and value is true', () => {
    mockGetParam.mockImplementation((key, source) =>
      key === 'wheel-of-fortune' && source === 'hash'
        ? 'wheel-of-fortune'
        : undefined
    );

    const { result } = renderHook(() =>
      useMatchPathsWithQuery([
        { path: casinoPathPattern, query: { 'wheel-of-fortune': 'true' } }
      ])
    );

    expect(result.current).toBe(true);
  });

  it('should return false when path does not match but query would match', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/sports/football'
    });
    (matchPath as jest.Mock).mockReturnValue(null);

    mockGetParam.mockImplementation((key, source) =>
      key === 'playMode' && source === 'query' ? 'real' : undefined
    );

    const { result } = renderHook(() =>
      useMatchPathsWithQuery([
        { path: casinoPathPattern, query: { playMode: 'real' } }
      ])
    );

    expect(result.current).toBe(false);
  });

  it('should return true when multiple paths are provided and one matches', () => {
    (matchPath as jest.Mock).mockImplementation((_pattern, pathname) =>
      pathname === casinoPathname ? { params: {} } : null
    );

    const { result } = renderHook(() =>
      useMatchPathsWithQuery([
        { path: '/sports/sport' },
        { path: casinoPathname },
        { path: '/games/:id' }
      ])
    );

    expect(result.current).toBe(true);
  });
});
