import { pathToUrl, post } from '@namespace/helpers';
import { deposit, withdraw } from './index';

const serviceId = 0;
const userId = 1368059;
const paymentsUrl = `/accounting/api/v1/users/${userId}/payments`;
const commonReqParams = {
  mode: 'cors',
  timeout: 60 * 1000
};
const isNodePayments = false;
const amount = '10';

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn().mockImplementation(() => Promise.resolve({})),
  post: jest.fn().mockImplementation(() => Promise.resolve({})),
  validateScheme: jest.fn(),
  pathToUrl: jest.fn()
}));

jest.mock('../constants', () => ({
  PAYMENTS_COMMON_REQ_PARAMS: {
    mode: 'cors',
    timeout: 60 * 1000
  }
}));

describe('payments-sw/api/balance', () => {
  it('withdraw', async () => {
    const body = {
      serviceId,
      amount
    };
    const url = `${paymentsUrl}/withdraw`;
    (pathToUrl as jest.Mock).mockReturnValue(url);
    await withdraw({ serviceId, userId, isNodePayments, amount });
    expect(post).toHaveBeenCalledWith({
      url,
      body,
      ...commonReqParams
    });
  });

  it('deposit', async () => {
    const walletHash = 'test_hash';
    const body = {
      walletHash,
      amount
    };
    const url = `${paymentsUrl}/deposit`;
    (pathToUrl as jest.Mock).mockReturnValue(url);
    await deposit({ walletHash, userId, isNodePayments, amount });
    expect(post).toHaveBeenCalledWith({
      url,
      body,
      ...commonReqParams
    });
  });

  it('should preserve formElements without camelizing', async () => {
    const walletHash = 'test_hash';
    const mockResponse = {
      status: 'success',
      response: { payment_url: 'https://example.com' },
      data: {
        transaction_id: 123,
        formElements: {
          field_one: 'value1',
          field_two: 'value2',
          nested_field: {
            inner_key: 'innerValue'
          }
        }
      }
    };

    (post as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await deposit({
      walletHash,
      userId,
      isNodePayments,
      amount
    });

    expect(result.data.formElements).toEqual({
      field_one: 'value1',
      field_two: 'value2',
      nested_field: {
        inner_key: 'innerValue'
      }
    });
  });
});
