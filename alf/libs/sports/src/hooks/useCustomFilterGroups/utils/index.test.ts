import { getEventsRequestParams } from './index';

describe('getEventsRequestParams', () => {
  it('should return empty array when no active custom filters are provided', () => {
    const result = getEventsRequestParams({
      customFiltersData: [],
      sportsData: {
        advFilterSportsById: {},
        advFilterCategoriesById: {}
      },
      lang: 'en',
      filterValue: null,
      lines: {}
    });

    expect(result).toEqual([]);
  });

  it('should handle a single active custom filter with valid sport and category', () => {
    const result = getEventsRequestParams({
      customFiltersData: [
        {
          sportId: 1,
          categoryId: 101,
          status: 'active',
          name: ['Football', 'Premier League'],
          tournamentId: 1001
        }
      ],
      sportsData: {
        advFilterSportsById: {
          1: { name: 'Football', weight: 1 }
        },
        advFilterCategoriesById: {
          101: { name: 'Premier League' }
        }
      },
      lang: 'en',
      filterValue: null,
      lines: {}
    });

    expect(result).toHaveLength(1);
    expect(result[0].requestData.by).toEqual({
      lang: 'en',
      head_markets: true,
      service_id: 0,
      tournament_id: { $in: [1001] }
    });
    expect(result[0].additionalData).toEqual({
      sportId: 1,
      sportName: 'Football',
      categoryId: 101,
      categoryName: 'Premier League',
      tournamentIds: [1001],
      lineKey: 'custom-filter-tournament-id-1001',
      sportWeight: 1
    });
  });

  it('should group and normalize filters by category', () => {
    const result = getEventsRequestParams({
      customFiltersData: [
        {
          sportId: 1,
          name: ['Mock name 1'],
          categoryId: 101,
          status: 'active',
          tournamentId: 1001
        },
        {
          sportId: 2,
          name: ['Mock name 2'],
          categoryId: 101,
          status: 'active',
          tournamentId: 1002
        }
      ],
      sportsData: {
        advFilterSportsById: {
          1: { name: 'Football', weight: 2 },
          2: { name: 'Basketball', weight: 1 }
        },
        advFilterCategoriesById: {
          101: { name: 'Team Sports' }
        }
      },
      lang: 'en',
      filterValue: null,
      lines: {}
    });

    expect(result).toHaveLength(1);
    expect(result[0].requestData.by).toEqual({
      lang: 'en',
      head_markets: true,
      service_id: 0,
      tournament_id: { $in: [1001, 1002] }
    });
    expect(result[0].additionalData).toEqual({
      sportId: 1,
      lineKey: 'custom-filter-tournament-id-1001',
      sportName: 'Mock name 1',
      categoryId: 101,
      categoryName: 'Team Sports',
      sportWeight: 2,
      tournamentIds: [1001, 1002]
    });
  });

  it('should include time filter when dateFilterValue is provided in the line', () => {
    const result = getEventsRequestParams({
      customFiltersData: [
        {
          sportId: 1,
          categoryId: 101,
          tournamentId: 1001,
          status: 'active',
          name: ['Football', 'Premier League']
        }
      ],
      sportsData: {
        advFilterSportsById: {
          1: { name: 'Football', weight: 1 }
        },
        advFilterCategoriesById: {
          101: { name: 'Premier League' }
        }
      },
      lang: 'en',
      filterValue: null,
      lines: {
        'custom-filter-sport-id-1': {
          dateFilterValue: {
            date: 'mock date',
            timeRange: [1609459200, 1609545600],
            tzDiff: -5
          },
          eventsIds: [],
          eventsMarketsIds: {}
        }
      }
    });

    expect(result).toHaveLength(1);
    expect(result[0].requestData.by).toEqual({
      lang: 'en',
      head_markets: true,
      service_id: 0,
      tournament_id: { $in: [1001] }
    });
  });

  it('should use given filter values when dateFilterValue is null', () => {
    const result = getEventsRequestParams({
      customFiltersData: [
        {
          sportId: 1,
          categoryId: 101,
          tournamentId: 1001,
          status: 'active',
          name: ['Football', 'Premier League']
        }
      ],
      sportsData: {
        advFilterSportsById: {
          1: { name: 'Football', weight: 1 }
        },
        advFilterCategoriesById: {
          101: { name: 'Premier League' }
        }
      },
      lang: 'en',
      filterValue: {
        timeRange: [1609459200, 1609545600],
        tzDiff: -5,
        date: '2023-01-01'
      },
      lines: {}
    });

    expect(result).toHaveLength(1);
    expect(result[0].requestData.by).toEqual({
      lang: 'en',
      head_markets: true,
      service_id: 0,
      tournament_id: { $in: [1001] }
    });
  });

  it('should use given filter values when categoryId is null', () => {
    const result = getEventsRequestParams({
      customFiltersData: [
        {
          sportId: 1,
          categoryId: null,
          tournamentId: 1001,
          status: 'active',
          name: ['Football', 'Premier League']
        },
        {
          sportId: 1,
          categoryId: null,
          tournamentId: 1002,
          status: 'active',
          name: ['Football', 'Premier League']
        }
      ],
      sportsData: {
        advFilterSportsById: {
          1: { name: 'Football', weight: 1 }
        },
        advFilterCategoriesById: {
          101: { name: 'Premier League' }
        }
      },
      lang: 'en',
      filterValue: {
        timeRange: [1609459200, 1609545600],
        tzDiff: -5,
        date: '2023-01-01'
      },
      lines: {}
    });

    expect(result).toHaveLength(2);
    expect(result[0].requestData.by).toEqual({
      lang: 'en',
      head_markets: true,
      service_id: 0,
      sport_id: 1
    });
  });
});
