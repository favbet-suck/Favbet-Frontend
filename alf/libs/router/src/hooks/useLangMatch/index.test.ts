import { type PathMatch, useMatch } from 'react-router';
import { renderHook } from '@testing-library/react';
import useHiddenLanguageInUrl from '@namespace/i18n/src/hooks/useHiddenLanguageInUrl';
import { useLangMatch } from './index';

jest.mock('react-router', () => ({
  useMatch: jest.fn()
}));

jest.mock('@namespace/i18n/src/hooks/useHiddenLanguageInUrl', () => ({
  __esModule: true,
  default: jest.fn()
}));

const useMatchMock = jest.mocked(useMatch);
const useHiddenLanguageInUrlMock = jest.mocked(useHiddenLanguageInUrl);

const createMatch = (path: string): PathMatch<string> => ({
  params: {},
  pathname: path,
  pathnameBase: path,
  pattern: {
    path,
    caseSensitive: false,
    end: true
  }
});

describe('useLangMatch', () => {
  it('Should match the path without language when language is hidden in URL', () => {
    useHiddenLanguageInUrlMock.mockReturnValue(true);
    useMatchMock.mockReturnValue(createMatch('/casino'));

    const { result } = renderHook(() => useLangMatch({ path: '/casino' }));

    expect(result.current).toEqual(
      expect.objectContaining({ pathname: '/casino' })
    );
  });

  it('Should match the path with language when language is not hidden in URL', () => {
    useHiddenLanguageInUrlMock.mockReturnValue(false);
    useMatchMock.mockReturnValue(createMatch('/:lang/casino'));

    const { result } = renderHook(() => useLangMatch({ path: '/casino' }));

    expect(result.current).toEqual(
      expect.objectContaining({ pathname: '/:lang/casino' })
    );
  });

  it('uses the default path when none is provided', () => {
    useHiddenLanguageInUrlMock.mockReturnValue(true);
    useMatchMock.mockReturnValue(createMatch('/'));

    const { result } = renderHook(() => useLangMatch({}));

    expect(result.current).toEqual(expect.objectContaining({ pathname: '/' }));
  });

  it('Should return an empty object when no match is found', () => {
    useHiddenLanguageInUrlMock.mockReturnValue(false);
    useMatchMock.mockReturnValue(null);

    const { result } = renderHook(() => useLangMatch({ path: '/casino' }));
    expect(result.current).toEqual({});
  });
});
