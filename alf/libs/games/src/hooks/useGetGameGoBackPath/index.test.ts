import { matchPath } from 'react-router';
import { renderHook } from '@testing-library/react';
import {
  formatAsUriParameters,
  getSessionStorageValue
} from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';
import { useGetGameGoBackPath } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}, {}])
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(() => ({}))
}));
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {},
  LOCAL_STORAGE_KEYS: {},
  getLocalStorageValue: jest.fn(),
  formatAsUriParameters: jest.fn()
}));
jest.mock('react-router', () => ({
  matchPath: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    games: '/casino',
    gamesSearch: '/search'
  })),
  useOtherSettings: jest.fn(() => ({
    pathsAliases: {
      '/': '/casino'
    }
  }))
}));

describe('useGetGameGoBackPath', () => {
  const casinoLobbyUrl = '/casino';
  const prevPathnameCasinoCategory = '/casino/slots';
  const prevPage = '2';
  const backTo = '/casino/roulette';

  it('should return casinoLobbyUrl when no params / no prevPathname', () => {
    const { result } = renderHook(() => useGetGameGoBackPath(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: casinoLobbyUrl,
      isPrevCasinoPathname: false
    });
  });

  it('should return backTo when it is defined', () => {
    useSearchParams.mockReturnValueOnce({ backTo });
    const { result } = renderHook(() => useGetGameGoBackPath(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: backTo,
      isPrevCasinoPathname: false
    });
  });

  it('should return "page" params if "prevPage" param exist and prev page is casino page', () => {
    useSearchParams.mockReturnValueOnce({ prevPage });
    (getSessionStorageValue as jest.Mock).mockReturnValueOnce(
      prevPathnameCasinoCategory
    );
    (matchPath as jest.Mock).mockReturnValueOnce({ page: prevPage });
    (formatAsUriParameters as jest.Mock).mockReturnValueOnce(
      `page=${prevPage}`
    );

    const { result } = renderHook(() => useGetGameGoBackPath(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: `${prevPathnameCasinoCategory}?page=${prevPage}`,
      isPrevCasinoPathname: true
    });
  });

  it('should return casinoLobbyUrl when prev path name is not casino', () => {
    (getSessionStorageValue as jest.Mock).mockReturnValueOnce('/sports');

    const { result } = renderHook(() => useGetGameGoBackPath(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: casinoLobbyUrl,
      isPrevCasinoPathname: false
    });
  });

  it('should detect if prev path is casino path', () => {
    (getSessionStorageValue as jest.Mock).mockReturnValueOnce('/casino/search');
    (matchPath as jest.Mock)
      .mockImplementationOnce(() => ({
        isExact: true,
        path: '/casino/search'
      }))
      .mockImplementationOnce(() => ({}));
    (formatAsUriParameters as jest.Mock).mockReturnValueOnce('');

    const { result } = renderHook(() => useGetGameGoBackPath(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: '/casino/search',
      isPrevCasinoPathname: true
    });
  });

  it('should detect save prev query value from search url', () => {
    (getSessionStorageValue as jest.Mock).mockReturnValueOnce(
      '/casino/search?query=gold'
    );
    (matchPath as jest.Mock)
      .mockImplementationOnce(() => ({
        isExact: true,
        path: '/casino/search'
      }))
      .mockImplementationOnce(() => ({}));
    (formatAsUriParameters as jest.Mock).mockReturnValueOnce('');

    const { result } = renderHook(() => useGetGameGoBackPath(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: '/casino/search?query=gold',
      isPrevCasinoPathname: true
    });
  });
});
