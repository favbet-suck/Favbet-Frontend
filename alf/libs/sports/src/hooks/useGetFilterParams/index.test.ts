import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { useMatchPath, useSearchParams } from '@namespace/router';
import { useSportBySportSlug } from '../../store';
import { useGetFilterParams } from './index';

jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn(),
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('../../store', () => ({
  useSportBySportSlug: jest.fn()
}));

describe('useGetFilterParams', () => {
  it('should return parsed filter parameters with valid path', () => {
    const mockSportSlug = 'soccer';
    const mockRoute = '/sports';
    const mockServiceId = 0;
    const mockCategories = ['100', '200'];
    const mockTournaments = ['300', '400'];

    (useMatchPath as jest.Mock).mockReturnValue({ sportSlug: mockSportSlug });
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/sports/soccer' });
    (useSearchParams as jest.Mock).mockReturnValue({
      categories: mockCategories,
      tournaments: mockTournaments
    });
    (useSportBySportSlug as jest.Mock).mockReturnValue({
      id: 1,
      name: 'Soccer'
    });

    const { result } = renderHook(() =>
      useGetFilterParams(mockRoute, mockServiceId)
    );

    expect(result.current).toEqual({
      sportSlug: mockSportSlug,
      activeSport: { id: 1, name: 'Soccer' },
      categoryIds: [100, 200],
      tournamentIds: [300, 400],
      isValidPath: true
    });
  });

  it('should return defaults when no search params are present', () => {
    const mockSportSlug = 'basketball';
    const mockRoute = '/sports';
    const mockServiceId = 0;

    (useMatchPath as jest.Mock).mockReturnValue({ sportSlug: mockSportSlug });
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/sports/basketball'
    });
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useSportBySportSlug as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() =>
      useGetFilterParams(mockRoute, mockServiceId)
    );

    expect(result.current).toEqual({
      sportSlug: mockSportSlug,
      activeSport: null,
      categoryIds: [],
      tournamentIds: [],
      isValidPath: true
    });
  });

  it('should mark invalid path if pathname does not match the route', () => {
    const mockSportSlug = 'tennis';
    const mockRoute = '/sports';
    const mockServiceId = 0;

    (useMatchPath as jest.Mock).mockReturnValue({ sportSlug: mockSportSlug });
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/invalid-path' });
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useSportBySportSlug as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() =>
      useGetFilterParams(mockRoute, mockServiceId)
    );

    expect(result.current).toEqual({
      sportSlug: mockSportSlug,
      activeSport: null,
      categoryIds: [],
      tournamentIds: [],
      isValidPath: false
    });
  });
});
