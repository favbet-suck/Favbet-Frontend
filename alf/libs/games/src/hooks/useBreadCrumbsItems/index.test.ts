import { renderHook } from '@testing-library/react';
import { useBreadCrumbsItems } from '.';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key // Mock translation function
  })
}));

describe('useBreadCrumbsItems', () => {
  const mockOrigin = 'http://localhost';
  const casinoRoute = '/casino';

  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      value: {
        origin: mockOrigin
      },
      writable: true
    });
  });

  it('should generate breadcrumbs with only lobby label', () => {
    const { result } = renderHook(() => useBreadCrumbsItems());
    const generateBreadCrumbsItems = result.current;

    const breadcrumbs = generateBreadCrumbsItems({}, {}, casinoRoute, 'Lobby');

    expect(breadcrumbs).toEqual([
      {
        label: 'Lobby',
        path: `${mockOrigin}${casinoRoute}`
      }
    ]);
  });

  it('should generate breadcrumbs with category and no provider', () => {
    const { result } = renderHook(() => useBreadCrumbsItems());
    const generateBreadCrumbsItems = result.current;

    const category = { id: '123', title: 'hot' };
    const breadcrumbs = generateBreadCrumbsItems(
      category,
      {},
      casinoRoute,
      'Lobby'
    );

    expect(breadcrumbs).toEqual([
      {
        label: 'Lobby',
        path: `${mockOrigin}${casinoRoute}`
      },
      {
        label: 'hot',
        path: `${mockOrigin}${casinoRoute}/123`
      }
    ]);
  });

  it('should generate breadcrumbs with provider and no category', () => {
    const { result } = renderHook(() => useBreadCrumbsItems());
    const generateBreadCrumbsItems = result.current;

    const provider = { id: '17', providerName: 'Playtech' };
    const breadcrumbs = generateBreadCrumbsItems(
      {},
      provider,
      casinoRoute,
      'Lobby'
    );

    expect(breadcrumbs).toEqual([
      {
        label: 'Lobby',
        path: `${mockOrigin}${casinoRoute}`
      },
      {
        label: 'Playtech',
        path: `${mockOrigin}${casinoRoute}/17`
      }
    ]);
  });

  it('should generate breadcrumbs with both provider and category', () => {
    const { result } = renderHook(() => useBreadCrumbsItems());
    const generateBreadCrumbsItems = result.current;

    const category = { id: '123', title: 'hot' };
    const provider = { id: '17', providerName: 'Playtech' };
    const breadcrumbs = generateBreadCrumbsItems(
      category,
      provider,
      casinoRoute,
      'Lobby'
    );

    expect(breadcrumbs).toEqual([
      {
        label: 'Lobby',
        path: `${mockOrigin}${casinoRoute}`
      },
      {
        label: 'Playtech, hot',
        path: `${mockOrigin}${casinoRoute}/17/123`
      }
    ]);
  });

  it('should generate breadcrumbs with empty lobby label', () => {
    const { result } = renderHook(() => useBreadCrumbsItems());
    const generateBreadCrumbsItems = result.current;

    const breadcrumbs = generateBreadCrumbsItems({}, {}, casinoRoute);

    expect(breadcrumbs).toEqual([
      {
        label: '',
        path: `${mockOrigin}${casinoRoute}`
      }
    ]);
  });
});
