import { postRPC } from '@namespace/helpers';
import { getTournaments } from './index';

const lang = 'en';
const serviceId = 0;
const sportId = 1;

const request = {
  by: {
    date: undefined,
    end_dt: undefined,
    lang,
    service_id: serviceId,
    event_count: 'tournament_id',
    sport_id: sportId,
    start_dt: undefined,
    time_range: undefined,
    tz_diff: undefined
  }
};

const result = [
  {
    categoryId: 917,
    eventCount: 8,
    sportId: 1,
    tournamentId: 17137,
    tournamentIsSummaries: null,
    tournamentName: 'Premier League',
    tournamentWeigh: 1
  }
];

jest.mock('@namespace/helpers', () => ({
  postRPC: jest.fn().mockImplementation(() =>
    Promise.resolve({
      id: 0,
      result: [
        {
          category_id: 917,
          event_count: 8,
          sport_id: 1,
          tournament_id: 17137,
          tournament_is_summaries: null,
          tournament_name: 'Premier League',
          tournament_weigh: 1
        }
      ]
    })
  )
}));

describe('sports/api', () => {
  it('getTournaments', async () => {
    const res = await getTournaments({ serviceId, lang, sportId });
    expect(postRPC).toHaveBeenCalledWith('frontend/tournament/get', request);
    expect(res).toEqual(result);
  });
});
