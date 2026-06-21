import React from 'react';
import { renderHook } from '@testing-library/react';
import { PageContext, useGeneralRoutes } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';
import { usePageShouldBeHydrate } from './index';

type PageContextValue = {
  page: {
    pageConfig?: {
      isSnippetPage?: boolean;
    };
  };
};

jest.mock('@namespace/cms', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');

  const MockPageContext = ReactActual.createContext<PageContextValue>({
    page: { pageConfig: {} }
  });

  return {
    PageContext: MockPageContext,
    useGeneralRoutes: jest.fn()
  };
});

jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn()
}));

type GeneralRoutes = {
  register?: string;
  registerSuccess?: string;
  promotions?: string;
  promotion?: string;
  tournament?: string;
  preMatchSport?: string;
  preMatchCategory?: string;
  preMatchTournament?: string;
  preMatchFavorites?: string;
  topEvents?: string;
  preMatchEvent?: string;
  sportSearch?: string;
  multipleDay?: string;
  preMatchLobby?: string;
  preMatchFilter?: string;
  login?: string;
  forgotPassword?: string;
};

const useGeneralRoutesMocked = useGeneralRoutes as unknown as jest.Mock;
const useMatchPathMocked = useMatchPath as unknown as jest.Mock;

const makeWrapper =
  (value: PageContextValue): React.FC<React.PropsWithChildren> =>
  ({ children }) =>
    React.createElement(PageContext.Provider, { value }, children);

describe('usePageShouldBeHydrate', () => {
  const routes: GeneralRoutes = {
    register: '/register',
    promotion: '/promos/promotions',
    preMatchEvent: '/sports/event',
    login: '/login'
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useGeneralRoutesMocked.mockReturnValue(routes);
  });

  it('returns true when isSnippetPage=true', () => {
    useMatchPathMocked.mockReturnValue([]);

    const wrapper = makeWrapper({
      page: { pageConfig: { isSnippetPage: true } }
    });

    const { result } = renderHook(() => usePageShouldBeHydrate(), { wrapper });

    expect(result.current).toBe(true);
  });

  it('returns true when match is not empty', () => {
    useMatchPathMocked.mockReturnValue([{}]);

    const wrapper = makeWrapper({
      page: { pageConfig: { isSnippetPage: false } }
    });

    const { result } = renderHook(() => usePageShouldBeHydrate(), { wrapper });

    expect(result.current).toBe(true);
  });

  it('returns false when isSnippetPage=false and match is empty', () => {
    useMatchPathMocked.mockReturnValue([]);

    const wrapper = makeWrapper({
      page: { pageConfig: { isSnippetPage: false } }
    });

    const { result } = renderHook(() => usePageShouldBeHydrate(), { wrapper });

    expect(result.current).toBe(false);
  });

  it('passes built paths to useMatchPath', () => {
    useMatchPathMocked.mockReturnValue([]);

    const wrapper = makeWrapper({
      page: { pageConfig: { isSnippetPage: false } }
    });

    renderHook(() => usePageShouldBeHydrate(), { wrapper });

    expect(useMatchPathMocked).toHaveBeenCalledTimes(1);

    const [paths, opts] = useMatchPathMocked.mock.calls[0] as [
      unknown,
      unknown
    ];

    expect(Array.isArray(paths)).toBe(true);
    expect(paths).toEqual(
      expect.arrayContaining([
        '/register',
        '/promos/promotions/:promoName',
        '/sports/event/:sport/:id',
        '/login',
        '/rules'
      ])
    );
    expect(opts).toEqual(
      expect.objectContaining({ isReturnFullMatch: true, catchAll: true })
    );
  });
});
