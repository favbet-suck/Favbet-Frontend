import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import {
  MockCategoriesIds,
  MockCategoryA,
  MockCategoryB
} from '../../mocks/category';
import { selectCategoriesBySportId } from './index';

describe('selectCategoriesBySportId', () => {
  const serviceId = MODE.PRE_MATCH;
  const sportId = 1;

  it('should return empty array when store has no data', () => {
    const selector = selectCategoriesBySportId(2, serviceId);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return categories ids when sportId is provided', () => {
    const selector = selectCategoriesBySportId(sportId, serviceId);

    const result = selector(MockStore);

    expect(result).toEqual([MockCategoryA, MockCategoryB]);
  });

  it('should return corrected order for selected categories', () => {
    const selector = selectCategoriesBySportId(sportId, serviceId);

    MockStore.categoriesIdsBySportId[sportId][serviceId] = [
      ...MockCategoriesIds.reverse()
    ];
    const result = selector(MockStore);

    expect(result).toEqual([MockCategoryB, MockCategoryA]);
  });
});
