import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockCategoriesIds } from '../../mocks/category';
import type { ServiceId } from '../../types';
import { selectCategoriesIds } from './index';

describe('selectCategoriesIds', () => {
  const serviceId = MODE.PRE_MATCH;

  it('should return selected categories when valid IDs are provided', () => {
    const selector = selectCategoriesIds(serviceId);
    const result = selector(MockStore);

    expect(result).toEqual(MockCategoriesIds);
  });

  it('should return an empty array when IDs do not exist in categories', () => {
    const selector = selectCategoriesIds(serviceId);
    MockStore.categories[serviceId].ids = [];
    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return an empty array when using other serviceId', () => {
    const selector = selectCategoriesIds(123 as ServiceId);
    const result = selector(MockStore);

    expect(result).toEqual([]);
  });
});
