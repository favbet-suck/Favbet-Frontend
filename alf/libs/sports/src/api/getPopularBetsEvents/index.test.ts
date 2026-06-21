import { getPopularBetsEvents } from './index';

const lang = 'en';
const sportId = 1;
const mockResponse = {
  sport_id: 1,
  sport_name: 'Soccer',
  sport_short_name: 'Soccer',
  sport_slug: 'soccer',
  sport_weigh: 1,
  event_count: null,
  events: [
    {
      category_id: 1019,
      category_is_summaries: false,
      category_name: 'Spain',
      category_weigh: 22,
      country_id: 8,
      event_broadcast_url: null
    }
  ]
};

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn().mockImplementation(() => Promise.resolve(mockResponse))
}));

describe('sports/api', () => {
  it('getPopularBetsEvents', async () => {
    const res = await getPopularBetsEvents({ lang, sportId });

    expect(res).toEqual({
      sportId: 1,
      sportName: 'Soccer',
      sportShortName: 'Soccer',
      sportSlug: 'soccer',
      sportWeigh: 1,
      eventCount: null,
      events: [
        {
          categoryId: 1019,
          categoryIsSummaries: false,
          categoryName: 'Spain',
          categoryWeigh: 22,
          countryId: 8,
          eventBroadcastUrl: null
        }
      ]
    });
  });
});
