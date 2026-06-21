import { post } from '@namespace/helpers';
import { getPayments } from './index';

jest.mock('@namespace/helpers', () => ({
  getAsJson: jest.fn().mockImplementation(() => Promise.resolve({})),
  post: jest.fn().mockImplementation(() => Promise.resolve({ response: {} })),
  validateScheme: jest.fn()
}));

describe('payments-sw/api/config', () => {
  it('getPayments', () => {
    const payload = {
      body: {},
      mode: 'cors',
      url: '/service/ext_pay_sys/v1/payment-services/list'
    };
    getPayments();
    expect(post).toHaveBeenCalledWith(payload);
  });
});
