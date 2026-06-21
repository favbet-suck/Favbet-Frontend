import { updateFilterWithNewTournaments } from './updateFilterWithNewTournaments';

describe('updateFilterWithNewTournaments', () => {
  const mockSelectedFilter = [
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

  const mockAdvFilterTournamentsById = {
    5929: { categoryId: '521' },
    1225: { categoryId: '906' }
  };

  it('should add new tournaments to filter and set status to active', () => {
    const result = updateFilterWithNewTournaments(
      mockSelectedFilter,
      ['5929', '1225'],
      '1',
      { advFilterTournamentsById: mockAdvFilterTournamentsById }
    );

    expect(result).toEqual([
      {
        sportId: '2',
        categoryId: '5122',
        tournamentId: '8938',
        status: 'inactive'
      },
      {
        sportId: '1',
        categoryId: '521',
        tournamentId: '5929',
        status: 'active'
      },
      {
        sportId: '1',
        categoryId: '906',
        tournamentId: '1225',
        status: 'active'
      },
      { sportId: '1', categoryId: undefined, status: 'active' }
    ]);
  });

  it('should remove tournaments from filter and set status to active', () => {
    const result = updateFilterWithNewTournaments(mockSelectedFilter, [], '1', {
      advFilterTournamentsById: mockAdvFilterTournamentsById
    });

    expect(result).toEqual([
      {
        sportId: '2',
        categoryId: '5122',
        tournamentId: '8938',
        status: 'inactive'
      },
      { sportId: '1', categoryId: undefined, status: 'active' }
    ]);
  });

  it('should handle both additions and removals of tournaments', () => {
    const result = updateFilterWithNewTournaments(
      mockSelectedFilter,
      ['5929', '1225'],
      '1',
      { advFilterTournamentsById: mockAdvFilterTournamentsById }
    );

    expect(result).toEqual([
      {
        sportId: '2',
        categoryId: '5122',
        tournamentId: '8938',
        status: 'inactive'
      },
      {
        sportId: '1',
        categoryId: '521',
        tournamentId: '5929',
        status: 'active'
      },
      {
        sportId: '1',
        categoryId: '906',
        tournamentId: '1225',
        status: 'active'
      },
      { sportId: '1', categoryId: undefined, status: 'active' }
    ]);
  });
});
