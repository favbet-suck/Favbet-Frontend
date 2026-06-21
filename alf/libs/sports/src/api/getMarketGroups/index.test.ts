import { postRPC } from '@namespace/helpers';
import { getMarketGroups } from './index';

const lang = 'en';
const serviceId = 1;
const sportId = 1;
const url = 'frontend/market_group/get';

const request = {
  by: {
    lang,
    service_id: serviceId,
    sport_id: sportId
  }
};

const result = {
  marketGroupId: 30050,
  marketGroupIsHead: 'no',
  marketGroupName: 'Main'
};

jest.mock('@namespace/helpers', () => ({
  postRPC: jest.fn().mockImplementation(() =>
    Promise.resolve({
      market_group_id: 30050,
      market_group_is_head: 'no',
      market_group_name: 'Main'
    })
  )
}));

describe('sports/api', () => {
  it('getMarketGroups', async () => {
    const res = await getMarketGroups({ serviceId, lang, sportId });
    expect(postRPC).toHaveBeenCalledWith(url, request);
    expect(res).toEqual(result);
  });
});
