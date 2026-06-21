import { pathToUrl, post } from '@namespace/helpers';
import { addToken, getTokens } from './index';

const serviceId = 0;
const commonReqParams = {
  mode: 'cors',
  timeout: 60 * 1000
};

jest.mock('../constants', () => ({
  PAYMENTS_COMMON_REQ_PARAMS: {
    mode: 'cors',
    timeout: 60 * 1000
  }
}));

jest.mock('@namespace/helpers', () => ({
  get: jest.fn().mockImplementation(() => Promise.resolve({})),
  post: jest.fn().mockImplementation(() => Promise.resolve({})),
  validateScheme: jest.fn(),
  pathToUrl: jest.fn()
}));

describe('payments-sw/api/tokens', () => {
  it('getTokens', async () => {
    const requestParams = {
      service_id: serviceId
    };
    const url = '/service/ext_pay_sys/v1/payment-accounts/list';
    await getTokens(requestParams);

    expect(post).toHaveBeenCalledWith({
      url,
      body: requestParams,
      ...commonReqParams
    });
  });

  describe('addToken', () => {
    const defaultAddTokenParams = {
      service_id: serviceId,
      data: { card: '1144412344718899' }
    };

    it('calls /service/payments/v2/payment-tokens when node payments is enabled', async () => {
      await addToken({
        params: defaultAddTokenParams,
        isNodePayments: true,
        extPaySysVersion: ''
      });

      expect(post).toHaveBeenCalledWith(
        expect.objectContaining({
          url: '/service/payments/v2/payment-tokens',
          body: defaultAddTokenParams,
          ...commonReqParams
        })
      );
    });

    it('calls /service/ext_pay_sys/v1/payment-accounts/create when node payments is disabled', async () => {
      const url = '/service/ext_pay_sys/v1/payment-accounts/create';
      jest.mocked(pathToUrl).mockReturnValue(url);

      await addToken({
        params: defaultAddTokenParams,
        isNodePayments: false,
        extPaySysVersion: 'v1'
      });

      expect(post).toHaveBeenCalledWith(
        expect.objectContaining({
          url,
          body: defaultAddTokenParams,
          ...commonReqParams
        })
      );
    });

    it('calls /service/ext_pay_sys/v2/payment-accounts/create when extPaySysVersion is v2', async () => {
      const url = '/service/ext_pay_sys/v2/payment-accounts/create';
      jest.mocked(pathToUrl).mockReturnValue(url);

      await addToken({
        params: defaultAddTokenParams,
        isNodePayments: false,
        extPaySysVersion: 'v2'
      });

      expect(post).toHaveBeenCalledWith(
        expect.objectContaining({
          url,
          body: defaultAddTokenParams,
          ...commonReqParams
        })
      );
    });
  });
});
