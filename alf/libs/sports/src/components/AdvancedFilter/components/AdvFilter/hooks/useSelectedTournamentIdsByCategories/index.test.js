import { renderHook } from '@testing-library/react';
import { useAdvFilterInnerCtxStore } from '../../store';
import { useSelectedTournamentIdsByCategories } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useAdvFilterInnerCtxStore: jest.fn()
}));

describe('useSelectedTournamentIdsByCategories', () => {
  it('should return the correct selected tournament ids', () => {
    const mockSelectedFilter = [
      { sportId: '218', tournamentId: '60212' },
      { sportId: '123', tournamentId: '85321' },
      { sportId: '218', tournamentId: '95231' }
    ];
    const mockStore = {
      filter: mockSelectedFilter,
      selectedSportId: '218'
    };
    useAdvFilterInnerCtxStore.mockImplementation((arg) => mockStore[arg]);

    const { result } = renderHook(() => useSelectedTournamentIdsByCategories());

    expect(result.current).toEqual(['60212', '95231']);
  });
});
