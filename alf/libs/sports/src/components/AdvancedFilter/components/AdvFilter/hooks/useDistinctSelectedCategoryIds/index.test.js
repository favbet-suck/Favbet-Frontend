import { renderHook } from '@testing-library/react';
import { useAdvFilterInnerCtxStore } from '../../store';
import { useDistinctSelectedCategoryIds } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useAdvFilterInnerCtxStore: jest.fn()
}));

describe('useDistinctSelectedCategoryIds', () => {
  it('should return distinct selected category ids', () => {
    const mockFilter = [
      {
        categoryId: 12,
        sportId: 1,
        tournamentId: null,
        name: ['Soccer', 'Specials', 'Golden Ball'],
        status: 'active'
      },
      {
        categoryId: 26,
        sportId: 185,
        tournamentId: null,
        name: ['E-Basketball', 'Europe', 'EPC Euroleague Cyber Cup'],
        status: 'active'
      },
      {
        categoryId: 12,
        sportId: 2,
        tournamentId: 3315320,
        name: ['Tennis', 'Summaries', 'Grand Slam tournaments'],
        status: 'active'
      }
    ];
    useAdvFilterInnerCtxStore.mockReturnValue(mockFilter);

    const { result } = renderHook(() => useDistinctSelectedCategoryIds());

    expect(result.current).toEqual([12, 26]);
  });

  it('should return an empty array', () => {
    useAdvFilterInnerCtxStore.mockReturnValue([{}, {}, {}]);

    const { result } = renderHook(() => useDistinctSelectedCategoryIds());

    expect(result.current).toEqual([]);
  });
});
