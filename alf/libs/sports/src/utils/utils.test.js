import { appendEventsByLineKey, getReadyCategories } from './utils';

describe('getReadyCategories', () => {
  it('should return an empty array if categories are empty', () => {
    const categories = {};
    const sportId = 1;

    const result = getReadyCategories(categories, sportId);

    expect(result).toEqual([]);
  });

  it('should return an empty array if no items match the sportId', () => {
    const categories = {
      category1: { data: [{ categoryId: 1, sportId: 2, eventCount: 5 }] }
    };
    const sportId = 3;

    const result = getReadyCategories(categories, sportId);

    expect(result).toEqual([]);
  });

  it('should return categories that match the sportId and calculate event counts', () => {
    const categories = {
      category1: {
        data: [
          {
            categoryId: 1,
            sportId: 1,
            eventCount: 5,
            categoryName: 'Category A'
          },
          {
            categoryId: 1,
            sportId: 1,
            eventCount: 10,
            categoryName: 'Category A'
          }
        ]
      },
      category2: {
        data: [
          {
            categoryId: 2,
            sportId: 1,
            eventCount: 8,
            categoryName: 'Category B'
          }
        ]
      }
    };
    const sportId = 1;

    const result = getReadyCategories(categories, sportId);

    expect(result).toEqual([
      {
        categoryId: 1,
        sportId: 1,
        eventCount: 15,
        sportSlug: 1,
        categoryName: 'Category A',
        sportName: 'Category A'
      },
      {
        categoryId: 2,
        sportId: 2,
        eventCount: 8,
        sportSlug: 2,
        categoryName: 'Category B',
        sportName: 'Category B'
      }
    ]);
  });

  it('should handle categories with no data', () => {
    const categories = {
      category1: { data: [] },
      category2: {
        data: [
          {
            categoryId: 3,
            sportId: 2,
            eventCount: 7,
            categoryName: 'Category C'
          }
        ]
      }
    };
    const sportId = 2;

    const result = getReadyCategories(categories, sportId);

    expect(result).toEqual([
      {
        categoryId: 3,
        sportId: 3,
        eventCount: 7,
        sportSlug: 3,
        categoryName: 'Category C',
        sportName: 'Category C'
      }
    ]);
  });
});

describe('appendEventsByLineKey', () => {
  it('should return an empty object when both currentLines and newLines are empty', () => {
    const currentLines = {};
    const newLines = {};

    const result = appendEventsByLineKey(currentLines, newLines);

    expect(result).toEqual({});
  });

  it('should merge eventsByTournaments and groupedEvents from currentLines and newLines', () => {
    const currentLines = {
      line1: {
        eventsByTournaments: {
          1: [1, 2]
        },
        groupedEvents: [[1, 2]]
      }
    };
    const newLines = {
      line1: {
        eventsByTournaments: {
          1: [3]
        },
        groupedEvents: [[3]]
      }
    };

    const result = appendEventsByLineKey(currentLines, newLines);

    expect(result).toEqual({
      line1: {
        eventsByTournaments: { 1: [1, 2, 3] },
        groupedEvents: [[1, 2], [3]]
      }
    });
  });
});
