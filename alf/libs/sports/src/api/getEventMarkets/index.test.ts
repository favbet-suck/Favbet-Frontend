import { postRPC } from '@namespace/helpers';
import { getEventMarkets } from './index';

const lang = 'en';
const serviceId = 0;
const eventId = 36585260;
const request = {
  by: {
    lang,
    service_id: serviceId,
    event_id: eventId
  }
};
const url = 'frontend/market/get';
const result = {
  id: 123,
  result: [
    {
      eventId: 36732724,
      marketHasParam: false,
      marketId: 1068683418,
      marketName: '1 X 2'
    }
  ]
};

jest.mock('@namespace/helpers', () => ({
  postRPC: jest.fn().mockImplementation(() =>
    Promise.resolve({
      id: 123,
      result: [
        {
          event_id: 36732724,
          market_has_param: false,
          market_id: 1068683418,
          market_name: '1 X 2'
        }
      ]
    })
  )
}));

describe('sports/api', () => {
  it('getEventMarkets', async () => {
    const res = await getEventMarkets({
      lang,
      serviceId,
      eventId
    });
    expect(postRPC).toHaveBeenCalledWith(url, request);
    expect(res).toEqual(result);
  });
});
