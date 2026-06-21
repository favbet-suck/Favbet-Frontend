import { getFavoritesList } from '.';

describe('getFavoritesList', () => {
  it('default values', () => {
    expect(getFavoritesList()).toStrictEqual([]);
  });
  it('should merge two arrays if isFavorite - true', () => {
    expect(getFavoritesList(['a'], ['b'])).toStrictEqual(['b', 'a']);
  });
  it('should filter game codes from favorites list if isFavorite - false', () => {
    expect(getFavoritesList(['a', 'b'], ['b'], false)).toStrictEqual(['a']);
  });
});
