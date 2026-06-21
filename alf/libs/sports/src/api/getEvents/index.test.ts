import { postRPC } from '@namespace/helpers';
import { CategoryId, EventId, TournamentId } from '../../store/types';
import { getEvents } from './index';

const categoryIds: CategoryId[] = [];
const eventIds: EventId[] = [1019];
const lang = 'en';
const serviceId = 0;
const tournamentsIds: TournamentId[] = [];
const sportId = 1;

const request = {
  by: {
    lang,
    sport_id: sportId,
    head_markets: true,
    service_id: serviceId,
    event_id: {
      $in: eventIds
    }
  }
};
const url = 'frontend/event/get';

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
  it('getEvents', async () => {
    const res = await getEvents({
      categoryIds,
      eventIds,
      lang,
      serviceId,
      tournamentsIds,
      sportId: 1
    });
    expect(postRPC).toHaveBeenCalledWith(url, request);
    expect(res).toEqual(result);
  });
});
