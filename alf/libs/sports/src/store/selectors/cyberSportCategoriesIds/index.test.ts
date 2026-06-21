import { MockStore } from '../../mocks';
import { MockCategoriesIds } from '../../mocks/category';
import { selectCyberSportCategoriesIds } from './index';

describe('selectCyberSportCategoriesIds', () => {
  it('should return empty array if no cyber sport category', () => {
    const selector = selectCyberSportCategoriesIds();

    const result = selector({});

    expect(result).toEqual([]);
  });

  it('should return cyber sport categories ids', () => {
    const selector = selectCyberSportCategoriesIds();

    const result = selector(MockStore);

    expect(result).toEqual(MockCategoriesIds);
  });
});
