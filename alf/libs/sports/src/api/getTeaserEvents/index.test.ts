import { post } from '@namespace/helpers';
import { getTeaserEvents } from './index';

const lang = 'en';
const url = '/service/lineout/frontend_api/teaser_events/';
const result = {
  teasers: {
    categoryId: 1013,
    categoryName: 'Europe',
    categoryWeigh: 3,
    countryId: 212,
    eventBroadcastUrl: null,
    eventId: 36016152,
    isAvailableInLive: true
  }
};

const events = [
  {
    eventId: 36016155,
    availableInLive: true,
    marketId: 1072519410,
    marketTemplateId: 1,
    resultTypeId: 1
  }
];
const request = {
  lang,
  events: [
    {
      event_id: 36016155,
      is_available_in_live: true,
      market_id: 1072519410,
      market_template_id: 1,
      result_type_id: 1
    }
  ]
};

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() =>
    Promise.resolve({
      teasers: {
        category_id: 1013,
        category_name: 'Europe',
        category_weigh: 3,
        country_id: 212,
        event_broadcast_url: null,
        event_id: 36016152,
        is_available_in_live: true
      }
    })
  )
}));

describe('sports/api', () => {
  it('getTeaserEvents', async () => {
    const res = await getTeaserEvents({ lang, events });
    expect(post).toHaveBeenCalledWith(url, request);
    expect(res).toEqual(result);
  });
});
