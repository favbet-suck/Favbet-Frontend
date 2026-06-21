import { updateFilterWithNewSport } from './updateFilterWithNewSport';

describe('updateFilterWithNewSport', () => {
  it('should append a new filter item with status active for the given sportId', () => {
    const existingFilter = [
      {
        sportId: '1',
        categoryId: '6212',
        tournamentId: '9295418',
        status: 'active'
      },
      {
        sportId: '2',
        categoryId: '5122',
        tournamentId: '8938',
        status: 'inactive'
      }
    ];

    const newSportId = '3';

    const result = updateFilterWithNewSport(existingFilter, newSportId);

    expect(result).toEqual([
      {
        sportId: '1',
        categoryId: '6212',
        tournamentId: '9295418',
        status: 'active'
      },
      {
        sportId: '2',
        categoryId: '5122',
        tournamentId: '8938',
        status: 'inactive'
      },
      {
        sportId: '3',
        status: 'active'
      }
    ]);
  });

  it('should not modify the filter if the sportId already exists in the filter', () => {
    const existingFilter = [
      {
        sportId: '1',
        categoryId: '6212',
        tournamentId: '9295418',
        status: 'active'
      },
      {
        sportId: '2',
        categoryId: '5122',
        tournamentId: '8938',
        status: 'inactive'
      }
    ];

    const existingSportId = '1';

    const result = updateFilterWithNewSport(existingFilter, existingSportId);

    expect(result).toEqual(existingFilter);
  });
});
