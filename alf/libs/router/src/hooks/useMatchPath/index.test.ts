import { matchPath, type PathMatch } from 'react-router';
import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { useMatchPath } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('react-router', () => ({
  matchPath: jest.fn()
}));

const useLocationMock = useLocation as jest.Mock;
const matchPathMock = matchPath as jest.Mock;

const createMatch = (
  params: Record<string, string | undefined>,
  pathname: string,
  patternPath: string
): PathMatch<string> => ({
  params,
  pathname,
  pathnameBase: pathname,
  pattern: {
    path: patternPath,
    caseSensitive: false,
    end: true
  }
});

const baseLocation = {
  pathname: '/sports/football',
  search: '',
  hash: '',
  state: null,
  key: 'key',
  langFromPath: 'en'
};

describe('useMatchPath', () => {
  it('Should return {} if no match', () => {
    useLocationMock.mockReturnValue(baseLocation);
    matchPathMock.mockReturnValue(null);

    const { result } = renderHook(() => useMatchPath(['/games/:id']));

    expect(result.current).toEqual({});
  });

  it('Should return matched route params', () => {
    const params = { id: 'sun-of-egypt-3' };
    useLocationMock.mockReturnValue({
      ...baseLocation,
      pathname: '/games/sun-of-egypt-3'
    });
    matchPathMock.mockReturnValue(
      createMatch(params, '/games/sun-of-egypt-3', '/games/:id')
    );

    const { result } = renderHook(() => useMatchPath(['/games/:id']));

    expect(result.current).toEqual(params);
  });

  it('Should return full match if isReturnFullMatch is true', () => {
    const match = createMatch(
      { id: 'sun-of-egypt-3' },
      '/games/sun-of-egypt-3',
      '/games/:id'
    );
    useLocationMock.mockReturnValue({
      ...baseLocation,
      pathname: '/games/sun-of-egypt-3'
    });
    matchPathMock.mockReturnValue(match);

    const { result } = renderHook(() =>
      useMatchPath(['/games/:id'], { isReturnFullMatch: true })
    );

    expect(result.current).toEqual(match);
  });

  it('supports catch-all matches', () => {
    const params = { id: '123', '*': 'details' };
    useLocationMock.mockReturnValue({
      ...baseLocation,
      pathname: '/games/123/details'
    });
    matchPathMock.mockReturnValue(
      createMatch(params, '/games/123/details', '/games/:id/*')
    );

    const { result } = renderHook(() =>
      useMatchPath(['/games/:id'], { catchAll: true })
    );

    expect(matchPathMock).toHaveBeenCalledWith(
      { path: '/games/:id/*' },
      '/games/123/details'
    );
    expect(result.current).toEqual(params);
  });
});
