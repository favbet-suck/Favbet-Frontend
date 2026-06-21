import { MODE } from '../../../constants';
import { selectCyberSportCategories } from './index';

describe('selectCyberSportCategories', () => {
  let selector: ReturnType<typeof selectCyberSportCategories>;

  beforeEach(() => {
    selector = selectCyberSportCategories();
  });

  it('returns an empty array when store has no data', () => {
    const emptyStore = {
      categories: { [MODE.PRE_MATCH]: {}, [MODE.IN_PLAY]: {} }
    };

    expect(selector(emptyStore)).toEqual([]);
  });

  it('ensure selected data has required fields', () => {
    const store = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football', eventCount: 3 }
          },
          ids: [1]
        },
        [MODE.IN_PLAY]: {}
      }
    };

    const expectedResult = [
      {
        categoryId: 1,
        categoryName: 'Football',
        eventCount: 3,
        sportId: 1,
        sportName: 'Football',
        sportSlug: 1
      }
    ];

    expect(selector(store)).toEqual(expectedResult);
  });

  it('merges and maps categories correctly', () => {
    const storeWithCategories = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football', eventCount: 3 },
            2: { categoryId: 2, categoryName: 'Basketball', eventCount: 5 }
          },
          ids: [1, 2]
        },
        [MODE.IN_PLAY]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football', eventCount: 2 },
            3: { categoryId: 3, categoryName: 'Tennis', eventCount: 1 }
          },
          ids: [1, 3]
        }
      }
    };

    const expectedResult = [
      {
        sportId: 1,
        sportSlug: 1,
        sportName: 'Football',
        eventCount: 5,
        categoryId: 1,
        categoryName: 'Football'
      },
      {
        sportId: 2,
        sportSlug: 2,
        sportName: 'Basketball',
        eventCount: 5,
        categoryId: 2,
        categoryName: 'Basketball'
      },
      {
        sportId: 3,
        sportSlug: 3,
        sportName: 'Tennis',
        eventCount: 1,
        categoryId: 3,
        categoryName: 'Tennis'
      }
    ];

    expect(selector(storeWithCategories)).toEqual(expectedResult);
  });

  it('sorts categories by categoryWeigh', () => {
    const storeWithWeights = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: {
              categoryId: 1,
              categoryName: 'Football',
              eventCount: 3,
              categoryWeigh: 2
            },
            2: {
              categoryId: 2,
              categoryName: 'Basketball',
              eventCount: 5,
              categoryWeigh: 1
            }
          },
          ids: [1, 2]
        },
        [MODE.IN_PLAY]: { data: {} }
      }
    };

    const expectedResult = [
      {
        sportId: 2,
        sportSlug: 2,
        sportName: 'Basketball',
        eventCount: 5,
        categoryId: 2,
        categoryName: 'Basketball',
        categoryWeigh: 1
      },
      {
        sportId: 1,
        sportSlug: 1,
        sportName: 'Football',
        eventCount: 3,
        categoryId: 1,
        categoryName: 'Football',
        categoryWeigh: 2
      }
    ];

    expect(selector(storeWithWeights)).toEqual(expectedResult);
  });

  it('handles missing categoryWeigh gracefully', () => {
    const storeWithoutWeights = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football', eventCount: 3 },
            2: {
              categoryId: 2,
              categoryName: 'Basketball',
              eventCount: 5,
              categoryWeigh: 1
            }
          },
          ids: [1, 2]
        },
        [MODE.IN_PLAY]: { data: {} }
      }
    };

    const expectedResult = [
      {
        sportId: 1,
        sportSlug: 1,
        sportName: 'Football',
        eventCount: 3,
        categoryId: 1,
        categoryName: 'Football'
      },
      {
        sportId: 2,
        sportSlug: 2,
        sportName: 'Basketball',
        eventCount: 5,
        categoryId: 2,
        categoryName: 'Basketball',
        categoryWeigh: 1
      }
    ];

    expect(selector(storeWithoutWeights)).toEqual(expectedResult);
  });

  it('ensures unique categories by categoryId', () => {
    const storeWithDuplicateIds = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football', eventCount: 3 }
          },
          ids: [1]
        },
        [MODE.IN_PLAY]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football', eventCount: 2 }
          },
          ids: [1]
        }
      }
    };

    const expectedResult = [
      {
        sportId: 1,
        sportSlug: 1,
        sportName: 'Football',
        eventCount: 5,
        categoryId: 1,
        categoryName: 'Football'
      }
    ];

    expect(selector(storeWithDuplicateIds)).toEqual(expectedResult);
  });

  it('handles cases where eventCount is undefined', () => {
    const storeWithMissingEventCount = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football' }
          },
          ids: [1]
        },
        [MODE.IN_PLAY]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football', eventCount: 2 }
          },
          ids: [1]
        }
      }
    };

    const expectedResult = [
      {
        sportId: 1,
        sportSlug: 1,
        sportName: 'Football',
        eventCount: 2,
        categoryId: 1,
        categoryName: 'Football'
      }
    ];

    expect(selector(storeWithMissingEventCount)).toEqual(expectedResult);
  });

  it('handles cases where both pre-match and live data have undefined eventCount', () => {
    const storeWithNoEventCounts = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football' }
          },
          ids: [1]
        },
        [MODE.IN_PLAY]: {
          data: {
            1: { categoryId: 1, categoryName: 'Football' }
          },
          ids: [1]
        }
      }
    };

    const expectedResult = [
      {
        sportId: 1,
        sportSlug: 1,
        sportName: 'Football',
        eventCount: 0,
        categoryId: 1,
        categoryName: 'Football'
      }
    ];

    expect(selector(storeWithNoEventCounts)).toEqual(expectedResult);
  });

  it('returns an empty array when no valid category IDs exist', () => {
    const storeWithNoValidIds = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {},
          ids: []
        },
        [MODE.IN_PLAY]: {
          data: {},
          ids: []
        }
      }
    };

    expect(selector(storeWithNoValidIds)).toEqual([]);
  });

  it('prioritizes live categories over pre-match ones when merging overlapping category IDs', () => {
    const storeWithConflictingData = {
      categories: {
        [MODE.PRE_MATCH]: {
          data: {
            1: {
              categoryId: 1,
              categoryName: 'Football',
              eventCount: 3,
              categoryWeigh: 5
            },
            2: {
              categoryId: 2,
              categoryName: 'Basketball',
              eventCount: 5,
              categoryWeigh: 2
            }
          },
          ids: [1, 2]
        },
        [MODE.IN_PLAY]: {
          data: {
            1: {
              categoryId: 1,
              categoryName: 'Football Live',
              eventCount: 2,
              categoryWeigh: 1
            },
            3: {
              categoryId: 3,
              categoryName: 'Tennis',
              eventCount: 1,
              categoryWeigh: 3
            }
          },
          ids: [1, 3]
        }
      }
    };

    const expectedResult = [
      {
        categoryId: 1,
        categoryName: 'Football Live',
        categoryWeigh: 1,
        eventCount: 5,
        sportId: 1,
        sportName: 'Football Live',
        sportSlug: 1
      },
      {
        categoryId: 2,
        categoryName: 'Basketball',
        categoryWeigh: 2,
        eventCount: 5,
        sportId: 2,
        sportName: 'Basketball',
        sportSlug: 2
      },
      {
        categoryId: 3,
        categoryName: 'Tennis',
        categoryWeigh: 3,
        eventCount: 1,
        sportId: 3,
        sportName: 'Tennis',
        sportSlug: 3
      }
    ];

    expect(selector(storeWithConflictingData)).toEqual(expectedResult);
  });
});
