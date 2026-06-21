import { MODE } from '../../../constants';
import { selectCyberSportTournamentsIdsByCategoryId } from './index';

describe('selectCyberSportTournamentsIdsByCategoryId', () => {
  let selector;
  const categoryId = 1;

  beforeEach(() => {
    selector = selectCyberSportTournamentsIdsByCategoryId(categoryId);
  });

  it('returns an empty array when store has no data', () => {
    const emptyStore = {
      tournaments: { [MODE.PRE_MATCH]: {}, [MODE.IN_PLAY]: {} }
    };
    expect(selector(emptyStore)).toEqual([]);
  });

  it('returns tournament IDs sorted by tournamentWeigh', () => {
    const store = {
      tournaments: {
        [MODE.PRE_MATCH]: {
          data: {
            101: { tournamentId: 101, categoryId, tournamentWeigh: 2 },
            102: { tournamentId: 102, categoryId, tournamentWeigh: 1 }
          },
          ids: [101, 102]
        },
        [MODE.IN_PLAY]: { data: {} }
      }
    };

    expect(selector(store)).toEqual([102, 101]);
  });

  it('merges pre-match and live tournaments, preferring live ones', () => {
    const store = {
      tournaments: {
        [MODE.PRE_MATCH]: {
          data: {
            101: { tournamentId: 101, categoryId, tournamentWeigh: 3 }
          },
          ids: [101]
        },
        [MODE.IN_PLAY]: {
          data: {
            101: { tournamentId: 101, categoryId, tournamentWeigh: 1 },
            103: { tournamentId: 103, categoryId, tournamentWeigh: 2 }
          },
          ids: [101, 103]
        }
      }
    };

    expect(selector(store)).toEqual([101, 103]);
  });

  it('filters out tournaments not matching categoryId', () => {
    const store = {
      tournaments: {
        [MODE.PRE_MATCH]: {
          data: {
            101: { tournamentId: 101, categoryId: 2, tournamentWeigh: 1 }
          },
          ids: [101]
        },
        [MODE.IN_PLAY]: {
          data: {
            102: { tournamentId: 102, categoryId, tournamentWeigh: 2 }
          },
          ids: [102]
        }
      }
    };

    expect(selector(store)).toEqual([102]);
  });

  it('ensures unique tournament IDs', () => {
    const store = {
      tournaments: {
        [MODE.PRE_MATCH]: {
          data: {
            101: { tournamentId: 101, categoryId, tournamentWeigh: 2 }
          },
          ids: [101]
        },
        [MODE.IN_PLAY]: {
          data: {
            101: { tournamentId: 101, categoryId, tournamentWeigh: 1 }
          },
          ids: [101]
        }
      }
    };

    expect(selector(store)).toEqual([101]);
  });

  it('handles missing tournamentWeigh gracefully', () => {
    const store = {
      tournaments: {
        [MODE.PRE_MATCH]: {
          data: {
            101: { tournamentId: 101, categoryId }
          },
          ids: [101]
        },
        [MODE.IN_PLAY]: { data: {} }
      }
    };

    expect(selector(store)).toEqual([101]);
  });
});
