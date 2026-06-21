import { renderHook } from '@testing-library/react';
import { useAdvFilterInnerCtxStore } from '../../store';
import { useSelectedCategoryIdsBySport } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useAdvFilterInnerCtxStore: jest.fn()
}));

describe('useSelectedCategoryIdsBySport', () => {
  it('should return the correct selected category ids', () => {
    const mockSelectedFilter = [
      { sportId: '88', categoryId: '1241' },
      { sportId: '88', categoryId: '5121' },
      { sportId: '456', categoryId: '345' }
    ];
    const mockStore = {
      filter: mockSelectedFilter,
      selectedSportId: '88'
    };
    useAdvFilterInnerCtxStore.mockImplementation((arg) => mockStore[arg]);

    const { result } = renderHook(() => useSelectedCategoryIdsBySport());

    expect(result.current).toEqual(['1241', '5121']);
  });
});
