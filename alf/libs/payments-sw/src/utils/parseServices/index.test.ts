import { PaymentMethod } from '../../api/config/types';
import { CMSPaymentServicesDescription } from '../../types/paymentService';
import { parseServices } from '.';

const PAYMENT_SERVICE_IDS = { deposit: [1, 2] };
jest.mock('../../constants', () => ({
  PAYMENT_SERVICE_IDS
}));

describe('parseServices', () => {
  it('should parse services correctly and validate limits', () => {
    const type = 'deposit';
    const paymentSystems: PaymentMethod[] = [
      {
        serviceId: 1,
        limits: { max: 1000, min: 0.01 },
        token: { required: false },
        hasBonus: false
      },
      {
        serviceId: 2,
        limits: { max: 500, min: 50 },
        token: { required: false },
        hasBonus: false
      },
      {
        serviceId: 3,
        limits: { max: 2000, min: 20 },
        token: { required: false },
        hasBonus: false
      }
    ];
    const paymentServicesDescription: CMSPaymentServicesDescription = {
      1: {
        currency: 'USD',
        icon: '',
        name: 'Service 1'
      },
      2: {
        name: 'Service 2',
        currency: 'USD',
        icon: ''
      }
    };
    const currency = 'USD';
    const paymentRedirectMap = {};

    const result = parseServices(
      type,
      paymentSystems,
      paymentServicesDescription,
      currency,
      paymentRedirectMap
    );

    const expected = {
      1: {
        name: 'Service 1',
        limits: { max: 1000, min: 0.01 },
        serviceId: 1,
        currency: 'USD',
        hasBonus: false,
        icon: '',
        token: { required: false }
      },
      2: {
        name: 'Service 2',
        limits: { max: 500, min: 50 },
        serviceId: 2,
        currency: 'USD',
        hasBonus: false,
        icon: '',
        token: { required: false }
      }
    };

    expect(result.data).toEqual(expected);
  });
});
