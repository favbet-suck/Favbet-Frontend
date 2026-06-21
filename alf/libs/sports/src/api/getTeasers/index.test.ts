import { get, getResourceFromCms } from '@namespace/helpers';
import { getTeasers, getTeasers2 } from './index';

const teasersNames = [
  'roma-spezia',
  'cadiz-granada',
  'brentford-manchester_united'
];

const result = {
  enabled: true,
  eventId: 36903381,
  id: '61af459e9e23028311b05b0e',
  marketId: 1070283467,
  marketTemplateId: 1
};

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn().mockImplementation(() =>
    Promise.resolve({
      enabled: true,
      event_id: 36903381,
      id: '61af459e9e23028311b05b0e',
      market_id: 1070283467,
      market_templateId: 1
    })
  ),
  getResourceFromCms: jest.fn().mockImplementation(() =>
    Promise.resolve([
      {
        teaserName: 'alba-cska',
        tournamentId: 17330,
        eventId: 36016155,
        availableInLive: true,
        categoryId: 1013
      }
    ])
  )
}));

describe('sports/api', () => {
  it('getTeasers', async () => {
    const res = await getTeasers();
    expect(get).toHaveBeenCalled();
    expect(res).toEqual(result);
  });
  it('getTeasers2', async () => {
    await getTeasers2({ teasersNames });
    expect(getResourceFromCms).toHaveBeenCalledWith(
      `/adm-gw01/public/teasers?${teasersNames
        .map((teaser, i) => `${i > 0 ? '&' : ''}teasersNames[]=${teaser}`)
        .join('')}`
    );
  });
});
