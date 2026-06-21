import { post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';
import { getTaxes, getTaxesByCode, getTaxesNew } from './index';
import { GetTaxesByCodeRequestParams, GetTaxesRequestParams } from './types';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({ response: {} })),
  validateScheme: jest.fn()
}));

describe('payments-sw/api/taxes', () => {
  it('getTaxes', () => {
    const url = '/service/ext_pay_sys/v1/taxes/calculate';
    const props: GetTaxesRequestParams = {
      amount: 10,
      serviceId: 0,
      currency: 'RON',
      paymentType: 'deposit'
    };
    getTaxes(props);
    expect(post).toHaveBeenCalledWith(url, props);
  });

  it('getTaxesByCode', () => {
    const url = '/service/payments/v1/deposit/verify';
    const props: GetTaxesByCodeRequestParams = {
      serviceId: 0,
      voucherId: '1234567898764321',
      lang: 'en'
    };
    getTaxesByCode(props);
    expect(post).toHaveBeenCalledWith(url, props);
  });

  describe('getTaxesNew', () => {
    it('calls post with correct URL and props', async () => {
      const props = {
        amount: 222,
        currency: 'UAH',
        serviceId: 10119,
        paymentType: 'withdraw'
      };

      await getTaxesNew(props);

      expect(post).toHaveBeenCalledWith(apiRoutes.getTaxesNew, props);
    });
  });
});
