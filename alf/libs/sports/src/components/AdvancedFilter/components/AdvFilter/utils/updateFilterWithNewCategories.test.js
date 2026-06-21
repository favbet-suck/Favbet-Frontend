import { updateFilterWithNewCategories } from './index';

describe('updateFilterWithNewCategories', () => {
  const mockSelectedFilter = [
    {
      sportId: '1',
      categoryId: '621',
      status: 'active'
    },
    {
      sportId: '2',
      categoryId: '512',
      status: 'inactive'
    }
  ];

  it('should add new categories to filter and set status to active', () => {
    const result = updateFilterWithNewCategories(
      mockSelectedFilter,
      ['715', '298'],
      '1'
    );

    expect(result).toEqual([
      {
        sportId: '2',
        categoryId: '512',
        status: 'inactive'
      },
      { sportId: '1', categoryId: '715', status: 'active' },
      { sportId: '1', categoryId: '298', status: 'active' }
    ]);
  });

  it('should remove categories from filter and set status to active', () => {
    const result = updateFilterWithNewCategories(mockSelectedFilter, [], '1');

    expect(result).toEqual([
      {
        sportId: '2',
        categoryId: '512',
        status: 'inactive'
      },
      { sportId: '1', status: 'active' }
    ]);
  });

  it('should handle both additions and removals of categories', () => {
    const result = updateFilterWithNewCategories(
      mockSelectedFilter,
      ['281', '702', '364'],
      '1'
    );

    expect(result).toEqual([
      {
        sportId: '2',
        categoryId: '512',
        status: 'inactive'
      },
      { sportId: '1', categoryId: '281', status: 'active' },
      { sportId: '1', categoryId: '702', status: 'active' },
      { sportId: '1', categoryId: '364', status: 'active' }
    ]);
  });
});
