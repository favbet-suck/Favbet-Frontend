import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useMatchPath } from '@namespace/router';
import { MODE, SPORT_IDS } from '../../constants';
import { useSportsbookStore } from '../../store';
import type { SportsBook } from '../../store/types';
import { useCyberSportGetPathParams } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn()
}));

describe('useCyberSportGetPathParams', () => {
  test('should correctly handle when route matches cyberSportFavorites', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/favorites'
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      cyberSportCategory: '/category',
      cyberSportTournament: '/tournament',
      cyberSportFavorites: '/favorites',
      cyberSport: '/all'
    });
    (useMatchPath as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() => useCyberSportGetPathParams());

    expect(result.current).toEqual({
      activeSport: {},
      category: { categoryId: 'favorites' },
      categoryId: null,
      tournament: null,
      isAllSports: false,
      isFavorites: true,
      isPathExist: false
    });
  });

  test('should return the correct activeCategory and activeTournament when route matches a tournament path', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/tournament/1/123'
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      cyberSportCategory: '/category',
      cyberSportTournament: '/tournament',
      cyberSportFavorites: '/favorites',
      cyberSport: '/all'
    });
    (useMatchPath as jest.Mock).mockReturnValue({
      categoryId: '1',
      tournamentId: '123'
    });
    useSportsbookStore.setState({
      sports: {
        1: [{ sportId: SPORT_IDS.CYBERSPORT }]
      },
      categories: {
        [MODE.PRE_MATCH]: {
          data: { 1: { categoryId: 1, categoryName: 'Category 1' } }
        }
      },
      tournaments: {
        [MODE.PRE_MATCH]: {
          data: { 123: { tournamentId: 123, tournamentName: 'Tournament 123' } }
        }
      }
    } as unknown as SportsBook);

    const { result } = renderHook(() => useCyberSportGetPathParams());

    expect(result.current).toEqual({
      activeSport: { sportId: SPORT_IDS.CYBERSPORT },
      category: {
        categoryId: 1,
        categoryName: 'Category 1',
        eventCount: 0,
        sportId: 1,
        sportName: 'Category 1',
        sportSlug: 1
      },
      categoryId: 1,
      tournament: {
        tournamentId: 123,
        tournamentName: 'Tournament 123',
        categoryId: 123,
        categoryName: 'Tournament 123',
        eventCount: 0
      },
      isAllSports: false,
      isFavorites: false,
      isPathExist: true
    });
  });

  test('should identify all sports path correctly', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/all'
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      cyberSportCategory: '/category',
      cyberSportTournament: '/tournament',
      cyberSportFavorites: '/favorites',
      cyberSport: '/all'
    });
    (useMatchPath as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() => useCyberSportGetPathParams());

    expect(result.current).toEqual({
      activeSport: {},
      category: null,
      categoryId: null,
      tournament: null,
      isAllSports: true,
      isFavorites: false,
      isPathExist: false
    });
  });
});
