import { post } from '@namespace/helpers';
import { getTopEventPresets } from './index';

const lang = 'en';
const serviceId = 0;
const tzDiff = 0;

const body = {
  lang,
  service_id: serviceId,
  tz_diff: tzDiff
};

const result = {
  categoryId: 1766,
  categoryName: 'Summaries',
  categoryWeigh: 1,
  countryId: 376,
  eventCount: 52,
  sportId: 1
};

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() =>
    Promise.resolve({
      category_id: 1766,
      category_name: 'Summaries',
      category_weigh: 1,
      country_id: 376,
      event_count: 52,
      sport_id: 1
    })
  )
}));

describe('sports/api', () => {
  it('getTopEventPresets', async () => {
    const res = await getTopEventPresets({
      lang,
      serviceId,
      tzDiff
    });
    expect(post).toHaveBeenCalledWith(
      '/service/lineout/frontend_api/presets/v4_3/',
      body
    );
    expect(res).toEqual(result);
  });
});
