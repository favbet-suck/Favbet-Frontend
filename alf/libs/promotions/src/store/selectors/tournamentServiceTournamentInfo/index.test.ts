import { renderHook } from '@testing-library/react';
import { mockTournaments } from '../../../mocks';
import * as usePromotionsStore from '../../store';
import { PromotionsState } from '../../types';
import {
  selectTournamentServiceTournamentInfo,
  useGetTournamentServiceTournamentInfo
} from './index';

const tournamentId = 123;

describe('selectTournamentServiceTournamentInfo', () => {
  it('should return tournament info if id exists', () => {
    const selector = selectTournamentServiceTournamentInfo(tournamentId);
    const state = {
      tournaments: {
        [tournamentId]: mockTournaments
      }
    };

    expect(selector(state)).toEqual(mockTournaments);
  });

  it('should return empty object if id does not exist', () => {
    const selector = selectTournamentServiceTournamentInfo(100);
    const state = {
      tournaments: {
        [tournamentId]: mockTournaments
      }
    };

    expect(selector(state)).toEqual({});
  });

  it('should return empty object if tournaments is undefined', () => {
    const selector = selectTournamentServiceTournamentInfo(tournamentId);
    const state = {};

    expect(selector(state)).toEqual({});
  });
});

describe('useGetTournamentServiceTournamentInfo', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return tournament info if id exists', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({
          tournaments: {
            [tournamentId]: mockTournaments
          }
        } as unknown as PromotionsState)
      );

    const { result } = renderHook(() =>
      useGetTournamentServiceTournamentInfo(tournamentId)
    );

    expect(result.current).toEqual(mockTournaments);
  });

  it('should return empty object if id not found', () => {
    jest
      .spyOn(usePromotionsStore, 'usePromotionsStore')
      .mockImplementation((selector) =>
        selector({
          tournaments: {}
        } as unknown as PromotionsState)
      );

    const { result } = renderHook(() =>
      useGetTournamentServiceTournamentInfo(999)
    );

    expect(result.current).toEqual({});
  });
});
