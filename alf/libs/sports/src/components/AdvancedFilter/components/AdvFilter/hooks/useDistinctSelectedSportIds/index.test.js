import { renderHook } from '@testing-library/react';
import { useAdvFilterInnerCtxStore } from '../../store';
import { useDistinctSelectedSportIds } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useAdvFilterInnerCtxStore: jest.fn()
}));

describe('useDistinctSelectedSportIds', () => {
  it('should return distinct selected sports ids', () => {
    const mockFilter = [
      {
        categoryId: null,
        sportId: 1,
        tournamentId: null
      },
      {
        categoryId: null,
        sportId: 185,
        tournamentId: null
      },
      {
        categoryId: null,
        sportId: 1,
        tournamentId: null
      }
    ];
    useAdvFilterInnerCtxStore.mockReturnValue(mockFilter);

    const { result } = renderHook(() => useDistinctSelectedSportIds());

    expect(result.current).toEqual([1, 185, 1]);
  });

  it('should return an empty array', () => {
    useAdvFilterInnerCtxStore.mockReturnValue([{}, {}, {}]);

    const { result } = renderHook(() => useDistinctSelectedSportIds());

    expect(result.current).toEqual([]);
  });
});
