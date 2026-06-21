import { postRPC } from '@namespace/helpers';
import { getHash } from './index';

const url = 'frontend/partner_config/get';
const serviceId = 0;
const request = {
  by: {
    service_id: {
      $in: [serviceId]
    }
  },
  fields: ['hash']
};

jest.mock('@namespace/helpers', () => ({
  postRPC: jest.fn().mockImplementation(() =>
    Promise.resolve({
      id: 123,
      result: {
        hash: [
          {
            operator_hash: '58a750'
          }
        ]
      }
    })
  )
}));

describe('sports/api', () => {
  it('getHash', async () => {
    await getHash(serviceId);
    expect(postRPC).toHaveBeenCalledWith(url, request);
  });
});
