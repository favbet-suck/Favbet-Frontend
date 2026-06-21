import { setFilterItemStatusActive } from './setFilterItemStatusActive';

describe('setFilterItemStatusActive', () => {
  it('should set status to active if not present', () => {
    const filterItem = {
      sportId: '1',
      categoryId: '6212',
      tournamentId: '9295418'
    };
    const result = setFilterItemStatusActive(filterItem);

    expect(result).toEqual({
      sportId: '1',
      categoryId: '6212',
      tournamentId: '9295418',
      status: 'active'
    });
  });

  it('should not modify filter item if status is already present', () => {
    const filterItem = {
      sportId: '1',
      categoryId: '6212',
      tournamentId: '9295418',
      status: 'inactive'
    };
    const result = setFilterItemStatusActive(filterItem);

    expect(result).toEqual({
      sportId: '1',
      categoryId: '6212',
      tournamentId: '9295418',
      status: 'inactive'
    });
  });
});
