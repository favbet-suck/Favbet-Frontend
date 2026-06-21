import { renderHook } from '@testing-library/react';
import { useLangMatch } from '../useLangMatch';
import { useRouteOptionalParams } from './index';

jest.mock('../useLangMatch', () => ({
  useLangMatch: jest.fn()
}));

const useLangMatchMock = useLangMatch as jest.Mock;

const createMatch = (
  params: Record<string, string | undefined>,
  pathname = '/games/sun-of-egypt-3'
) => ({
  params,
  pathname,
  pathnameBase: pathname,
  pattern: {
    path: '/games/:id/*',
    caseSensitive: false,
    end: true
  }
});

describe('useRouteOptionalParams', () => {
  it('Should return url with route and optional params', () => {
    const params = { id: 'sun-of-egypt-3', '*': 'realMode/true/' };
    useLangMatchMock.mockReturnValue(createMatch(params));

    const { result } = renderHook(() => useRouteOptionalParams('/games/:id/*'));

    expect(result.current).toEqual({
      id: 'sun-of-egypt-3',
      optional: ['realMode', 'true']
    });
  });

  it('Should return url without optional params', () => {
    const params = { id: 'sun-of-egypt-3' };
    useLangMatchMock.mockReturnValue(createMatch(params));

    const { result } = renderHook(() => useRouteOptionalParams('/games/:id'));

    expect(result.current).toEqual({ id: 'sun-of-egypt-3' });
  });

  it('Should return {} if params doesnt exist', () => {
    useLangMatchMock.mockReturnValue({});

    const { result } = renderHook(() => useRouteOptionalParams('/games'));

    expect(result.current).toEqual({});
  });
});
