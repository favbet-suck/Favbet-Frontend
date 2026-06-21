import { postRPC } from '@namespace/helpers';
import { getCategories } from './index';

const lang = 'en';
const serviceId = 0;
const sportIds = [1];

const url = 'frontend/category/get';

const request = {
  by: {
    date: '',
    end_dt: '',
    lang,
    service_id: serviceId,
    event_count: 'category_id',
    sport_id: {
      $in: sportIds
    },
    start_dt: '',
    time_range: '',
    tz_diff: 10
  }
};

const result = [
  {
    categoryId: 1766,
    categoryIsSummaries: null,
    categoryName: 'Summaries',
    categoryWeigh: 1,
    countryId: 376,
    eventCount: 52,
    sportId: 1
  }
];

jest.mock('@namespace/helpers', () => ({
  postRPC: jest.fn().mockImplementation(() =>
    Promise.resolve({
      id: 123,
      result: [
        {
          category_id: 1766,
          category_is_summaries: null,
          category_name: 'Summaries',
          category_weigh: 1,
          country_id: 376,
          event_count: 52,
          sport_id: 1
        }
      ]
    })
  )
}));

describe('sports/api', () => {
  it('getCategories', async () => {
    const res = await getCategories({
      serviceId,
      lang,
      sportIds,
      date: '',
      endDate: '',
      startDate: '',
      timeRange: '',
      tzDiff: 10
    });
    expect(postRPC).toHaveBeenCalledWith(url, request);
    expect(res).toEqual(result);
  });
});
