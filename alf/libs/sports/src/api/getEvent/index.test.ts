import { postRPC } from '@namespace/helpers';
import { MODE } from '../../constants';
import { getEvent } from './index';

const lang = 'en';
const eventId = 36585260;
const url = 'frontend/event/get';
const request = {
  by: {
    lang,
    head_markets: false,
    event_id: eventId,
    service_id: MODE.IN_PLAY
  }
};
const result = {
  id: 123,
  result: {
    categoryId: 1766,
    categoryIsSummaries: null,
    categoryName: 'Summaries',
    categoryWeigh: 1,
    countryId: 376,
    eventCount: 52,
    sportId: 1
  }
};

jest.mock('@namespace/helpers', () => ({
  postRPC: jest.fn().mockImplementation(() =>
    Promise.resolve({
      id: 123,
      result: {
        category_id: 1766,
        category_is_summaries: null,
        category_name: 'Summaries',
        category_weigh: 1,
        country_id: 376,
        event_count: 52,
        sport_id: 1
      }
    })
  )
}));

describe('sports/api', () => {
  it('getEvent', async () => {
    const res = await getEvent({
      lang,
      eventId,
      serviceId: MODE.IN_PLAY
    });
    expect(postRPC).toHaveBeenCalledWith(url, request);
    expect(res).toEqual(result);
  });
});
