import { renderHook } from '@testing-library/react';
import { useLangMatch } from '../useLangMatch';
import { useRouteParams } from './index';

jest.mock('../useLangMatch', () => ({
  useLangMatch: jest.fn()
}));

const useLangMatchMock = jest.mocked(useLangMatch);

const createMatch = (
  params: Record<string, string | undefined>,
  pathname = '/games/sun-of-egypt-3'
) => ({
  params,
  pathname,
  pathnameBase: pathname,
  pattern: {
    path: '/games/:id',
    caseSensitive: false,
    end: true
  }
});

describe('useRouteParams', () => {
  it('Should return url with route params', () => {
    const params = { id: 'sun-of-egypt-3' };
    useLangMatchMock.mockReturnValue(createMatch(params));
    const { result } = renderHook(() => useRouteParams('/games/:id'));

    expect(result.current).toEqual(params);
  });

  it('Should return url without route params', () => {
    useLangMatchMock.mockReturnValue({});
    const { result } = renderHook(() => useRouteParams('/games'));

    expect(result.current).toEqual({});
  });

  it('uses the default path when none is provided', () => {
    useLangMatchMock.mockReturnValue({});

    const { result } = renderHook(() => useRouteParams());

    expect(result.current).toEqual({});
  });
});
