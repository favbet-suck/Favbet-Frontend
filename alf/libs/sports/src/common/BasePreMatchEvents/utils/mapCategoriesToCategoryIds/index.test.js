import util from './index';

describe('libs/sports/BasePreMatchEvents/mapCategoriesToCategoryIds', () => {
  it('pass "null" & "undefined" as items', () => {
    const items = [
      { categoryId: undefined },
      { categoryId: null },
      { categoryId: '1' }
    ];
    const result = util(items);

    expect(result).toStrictEqual(['1']);
  });
});
