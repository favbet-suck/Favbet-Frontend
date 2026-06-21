import { post } from '@namespace/helpers';
import { GetItemsResponse } from './types';
import { getAtw } from '.';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({ response: {} }))
}));

describe('getAtw', () => {
  it('call with correct params', () => {
    const url = '/service/fin_engine/v2/transactions/atw';
    const body = {};
    const headers = {
      'Content-Type': 'application/json'
    };

    getAtw();
    expect(post).toHaveBeenCalledWith({ url, body, headers });
  });

  it('returns { atw, currency } when status is success and items exist', async () => {
    const mockResponse: GetItemsResponse = {
      status: 'success',
      data: {
        items: [
          {
            atw: '123',
            currency: 'EUR'
          }
        ]
      }
    };

    (post as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getAtw();

    expect(result).toEqual({
      atw: 123,
      currency: 'EUR'
    });
  });

  it('returns null when status is error', async () => {
    const mockResponse: GetItemsResponse = {
      status: 'error',
      data: {
        items: [
          {
            atw: '123',
            currency: 'EUR'
          }
        ]
      }
    };

    (post as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getAtw();

    expect(result).toBeNull();
  });
});
