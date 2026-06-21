import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { selectCategories } from './index';

describe('selectCategories', () => {
  let selector: ReturnType<typeof selectCategories>;
  const serviceId = MODE.PRE_MATCH;

  beforeEach(() => {
    selector = selectCategories(serviceId);
  });

  it('returns an empty array when store has no data', () => {
    const emptyStore = {
      categories: {
        [serviceId]: {
          data: {},
          ids: []
        }
      }
    };

    expect(selector(emptyStore)).toEqual({});
  });

  it('returns mock categories map', () => {
    expect(selector(MockStore)).toEqual(MockStore.categories[serviceId].data);
  });
});
