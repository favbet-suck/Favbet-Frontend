import { postRPC } from '@namespace/helpers';
import { getSports } from './index';

const lang = 'en';
const serviceId = 1;
const url = 'frontend/sport/get';
const result = [
  {
    eventCount: 26,
    sportId: 1,
    sportName: 'Soccer',
    sportShortName: 'Soccer',
    sportSlug: 'soccer',
    sportWeigh: 2
  }
];

const request = {
  by: {
    date: '',
    end_dt: '',
    lang,
    event_count: 'sport_id',
    in_play: true,
    service_id: serviceId,
    start_dt: '',
    time_range: '',
    tz_diff: 0
  }
};

jest.mock('@namespace/helpers', () => ({
  postRPC: jest.fn().mockImplementation(() =>
    Promise.resolve({
      id: 123,
      result: [
        {
          event_count: 26,
          sport_id: 1,
          sport_name: 'Soccer',
          sport_short_name: 'Soccer',
          sport_slug: 'soccer',
          sport_weigh: 2
        }
      ]
    })
  )
}));

describe('sports/api', () => {
  it('getSports', async () => {
    const res = await getSports({
      serviceId,
      lang,
      date: '',
      endDate: '',
      startDate: '',
      timeRange: '',
      tzDiff: 0
    });
    expect(postRPC).toHaveBeenCalledWith(url, request);
    expect(res).toEqual(result);
  });
});
