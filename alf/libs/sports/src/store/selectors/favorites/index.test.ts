import { MockStore } from '../../mocks';
import { selectFavoritesByName } from './index';

describe('selectFavoritesByName', () => {
  const {
    favorites: { categories, events, sports }
  } = MockStore;

  it('should return array of favorite category ids', () => {
    const selector = selectFavoritesByName('categories');

    const result = selector(MockStore);

    expect(result).toEqual(categories);
  });

  it('should return array of favorite event ids', () => {
    const selector = selectFavoritesByName('events');

    const result = selector(MockStore);

    expect(result).toEqual(events);
  });

  it('should return array of favorite sport ids', () => {
    const selector = selectFavoritesByName('sports');

    const result = selector(MockStore);

    expect(result).toEqual(sports);
  });
});
