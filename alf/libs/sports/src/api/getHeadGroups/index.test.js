import { post } from '@namespace/helpers';
import { getHeadGroups } from './index';

const lang = 'en';
const serviceIds = [0, 1];
const result = {
  marketTemplateId: 1196,
  marketTemplateName: 'Match Winner',
  marketTemplateWeight: 100,
  marketTypeCount: 0,
  marketTypeId: 0
};

const body = {
  lang,
  service_id: {
    $in: serviceIds
  }
};

const url = '/service/lineout/frontend_api/head_groups/';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() =>
    Promise.resolve({
      market_template_id: 1196,
      market_template_name: 'Match Winner',
      market_template_weight: 100,
      market_type_count: 0,
      market_type_id: 0
    })
  )
}));

describe('sports/api', () => {
  it('getHeadGroups', async () => {
    const res = await getHeadGroups({
      lang,
      serviceIds
    });
    expect(post).toHaveBeenCalledWith(url, body);
    expect(result).toEqual(res);
  });
});
