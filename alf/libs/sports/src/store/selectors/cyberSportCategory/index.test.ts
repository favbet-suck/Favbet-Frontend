import { MockStore } from '../../mocks';
import { MockCategoryA, MockCategoryC } from '../../mocks/category';
import { selectCyberSportCategory } from './index';

describe('selectCyberSportCategory', () => {
  const categoryId = 1;

  it('should return null if no category is selected', () => {
    const selector = selectCyberSportCategory(3);

    const result = selector(MockStore);

    expect(result).toBeNull();
  });

  it('should return selected correctly merged category by ID', () => {
    const selector = selectCyberSportCategory(categoryId);

    const result = selector(MockStore);

    expect(result).toEqual({
      ...MockCategoryC,
      sportId: MockCategoryC.categoryId,
      sportName: MockCategoryC.categoryName,
      sportSlug: MockCategoryC.categoryId,
      eventCount: MockCategoryA.eventCount + MockCategoryC.eventCount
    });
  });
});
