import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockCategoryA, MockCategoryB } from '../../mocks/category';
import { selectCategoriesByIds } from './index';

describe('selectCategoriesByIds', () => {
  const serviceId = MODE.PRE_MATCH;

  it('should return selected categories when valid IDs are provided', () => {
    const selector = selectCategoriesByIds([1, 2], serviceId);
    const result = selector(MockStore);

    expect(result).toEqual([MockCategoryA, MockCategoryB]);
  });

  it('should return an empty array when IDs do not exist in categories', () => {
    const selector = selectCategoriesByIds([3, 4], serviceId);
    const result = selector(MockStore);

    expect(result).toEqual([]);
  });
});
