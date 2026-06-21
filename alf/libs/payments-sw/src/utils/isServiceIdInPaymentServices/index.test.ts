import { PaymentType } from '../../types/common';
import { PaymentService } from '../../types/paymentService';
import { isServiceIdInPaymentServices } from './index';

describe('isServiceIdInPaymentServices', () => {
  it('returns true if serviceId is present', () => {
    const services = [
      { serviceId: 10119 },
      { serviceId: 10120 },
      { serviceId: 10121 }
    ] as PaymentService<PaymentType>[];

    expect(isServiceIdInPaymentServices(10120, services)).toEqual(true);
  });

  it('returns false if serviceId is not present', () => {
    const services = [
      { serviceId: 10119 },
      { serviceId: 10120 }
    ] as PaymentService<PaymentType>[];

    expect(isServiceIdInPaymentServices(10100, services)).toEqual(false);
  });

  it('returns false for an empty array', () => {
    expect(isServiceIdInPaymentServices(10120, [])).toEqual(false);
  });
});
