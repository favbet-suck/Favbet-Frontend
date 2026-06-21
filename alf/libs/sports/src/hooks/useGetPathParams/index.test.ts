import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useMatchPath } from '@namespace/router';
import {
  useCategory,
  useEvent,
  useSportBySportSlug,
  useSportsbookStore,
  useTournament
} from '../../store';
import type { ServiceId } from '../../store/types';
import { useGetPathParams } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn()
}));

jest.mock('../../store', () => ({
  useGeneralRoutes: jest.fn(),
  useEvent: jest.fn(),
  useSportBySportSlug: jest.fn(),
  useSportsbookStore: jest.fn(),
  useCategory: jest.fn(),
  useTournament: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useRef: jest.fn((val) => ({ current: val })),
  useEffect: jest.fn((fn) => fn())
}));

describe('useGetPathParams', () => {
  const mockGeneralRoutes = {
    liveSport: '/live-sport',
    preMatchSport: '/pre-match-sport',
    topEvents: '/top-events',
    preMatchCategory: '/pre-match-category',
    preMatchTournament: '/pre-match-tournament',
    preMatchEvent: '/pre-match-event',
    liveEvent: '/live-event',
    cyberSportCategory: '/cyber-sport',
    preMatchFilter: '/pre-match-filter'
  };

  const mockLocation = { pathname: '/pre-match-sport/football' };
  const mockRouteParams = {
    sportName: 'football',
    categoryId: '123',
    eventId: '456',
    topId: '789',
    tournamentId: '101112'
  };

  beforeEach(() => {
    (useGeneralRoutes as jest.Mock).mockReturnValue(mockGeneralRoutes);
    (useLocation as jest.Mock).mockReturnValue(mockLocation);
    (useMatchPath as jest.Mock).mockReturnValue(mockRouteParams);
    (useEvent as jest.Mock).mockReturnValue({ categoryId: '200' });
    (useSportsbookStore as unknown as jest.Mock).mockReturnValue({
      sportDataState: { isLoaded: true }
    });
    (useSportBySportSlug as jest.Mock).mockReturnValue({
      id: 1,
      name: 'Football'
    });
    (useCategory as jest.Mock).mockReturnValue({
      id: 123,
      name: 'Premier League'
    });
    (useTournament as jest.Mock).mockReturnValue({
      id: 101112,
      name: 'World Cup'
    });
  });

  it('should return correct path parameters and active entities when all inputs are provided', () => {
    const { result } = renderHook(() => useGetPathParams(1));

    expect(result.current).toEqual({
      sportSlug: 'football',
      eventId: '456',
      event: { categoryId: '200' },
      topId: '789',
      categoryId: 123,
      activeSport: { id: 1, name: 'Football' },
      category: { id: 123, name: 'Premier League' },
      tournament: { id: 101112, name: 'World Cup' },
      tournamentId: 101112
    });
  });

  it('should memoize parameters when isMemoizedParams is true', () => {
    const { result, rerender } = renderHook(
      ({
        serviceId,
        isMemoizedParams
      }: {
        serviceId: ServiceId;
        isMemoizedParams: boolean;
      }) => useGetPathParams(serviceId, isMemoizedParams),
      {
        initialProps: { serviceId: 1, isMemoizedParams: true }
      }
    );

    expect(result.current.sportSlug).toBe('football');

    rerender({ serviceId: 1, isMemoizedParams: true });

    (useMatchPath as jest.Mock).mockReturnValue({
      sportName: 'new-sport',
      categoryId: '999'
    });

    expect(result.current.sportSlug).toBe('football');
    expect(result.current.categoryId).toBe(123);
  });

  it('should update route parameters when isMemoizedParams is  false', () => {
    const { result, rerender } = renderHook(
      ({
        serviceId,
        isMemoizedParams
      }: {
        serviceId: ServiceId;
        isMemoizedParams: boolean;
      }) => useGetPathParams(serviceId, isMemoizedParams),
      {
        initialProps: { serviceId: 1, isMemoizedParams: false }
      }
    );

    expect(result.current.sportSlug).toBe('football');

    (useMatchPath as jest.Mock).mockReturnValue({
      sportName: 'new-sport',
      categoryId: '999'
    });

    rerender({ serviceId: 1, isMemoizedParams: false });

    expect(result.current.sportSlug).toBe('new-sport');
    expect(result.current.categoryId).toBe(999);
  });
});
