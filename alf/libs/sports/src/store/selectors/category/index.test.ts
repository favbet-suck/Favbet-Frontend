import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockCategoryA } from '../../mocks/category';
import { selectCategoryById } from './index';

describe('selectCategoryById', () => {
  const serviceId = MODE.PRE_MATCH;

  it('should return selected category by ID', () => {
    const selector = selectCategoryById(1, serviceId);

    const result = selector(MockStore);

    expect(result).toEqual(MockCategoryA);
  });

  it('should return null when ID does not exist in categories', () => {
    const selector = selectCategoryById(3, serviceId);

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return null when service ID does not exist in categories', () => {
    const selector = selectCategoryById(3, MODE.IN_PLAY);

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });
});
