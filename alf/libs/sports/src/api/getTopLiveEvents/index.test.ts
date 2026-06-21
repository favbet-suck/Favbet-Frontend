import { post } from '@namespace/helpers';
import { getTopLiveEvents } from './index';

const language = 'en';
const result = {
  events: [
    {
      categoryId: 938,
      categoryIsSummaries: false,
      categoryName: 'England',
      categoryWeigh: 21,
      countryId: 2,
      eventBroadcastUrl: null
    }
  ]
};

const body = {
  lang: language,
  tags: ['top_live']
};

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() =>
    Promise.resolve({
      events: [
        {
          category_id: 938,
          category_is_summaries: false,
          category_name: 'England',
          category_weigh: 21,
          country_id: 2,
          event_broadcast_url: null
        }
      ]
    })
  )
}));

describe('sports/api', () => {
  it('getTopLiveEvents', async () => {
    const res = await getTopLiveEvents({ language });
    expect(post).toHaveBeenCalledWith(
      '/service/lineout/frontend_api/top_live/',
      body
    );
    expect(res).toEqual(result);
  });
});
