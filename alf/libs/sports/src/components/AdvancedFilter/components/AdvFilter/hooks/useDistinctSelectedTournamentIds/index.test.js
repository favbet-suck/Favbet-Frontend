import { renderHook } from '@testing-library/react';
import { useAdvFilterInnerCtxStore } from '../../store';
import { useDistinctSelectedTournamentIds } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useAdvFilterInnerCtxStore: jest.fn()
}));

describe('useDistinctSelectedTournamentIds', () => {
  it('should return distinct selected category ids', () => {
    const mockFilter = [
      {
        categoryId: 12,
        sportId: 1,
        tournamentId: 1852
      },
      {
        categoryId: 26,
        sportId: 185,
        tournamentId: 1852
      },
      {
        categoryId: 12,
        sportId: 2,
        tournamentId: 3315320
      }
    ];
    useAdvFilterInnerCtxStore.mockReturnValue(mockFilter);

    const { result } = renderHook(() => useDistinctSelectedTournamentIds());

    expect(result.current).toEqual([1852, 1852, 3315320]);
  });

  it('should return an empty array', () => {
    useAdvFilterInnerCtxStore.mockReturnValue([{}, {}, {}]);

    const { result } = renderHook(() => useDistinctSelectedTournamentIds());

    expect(result.current).toEqual([]);
  });
});
