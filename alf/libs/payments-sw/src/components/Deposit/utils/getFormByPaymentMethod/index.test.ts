import { PaymentMethodId } from '../../../../types/paymentMethodId';
import { getFormByPaymentMethod } from './index';

jest.mock('../../PaymentMethodForms/constants', () => ({
  DEPOSIT_PAYMENT_FORMS_MAP: {
    'deposit-p2p': jest.fn(),
    'deposit-apple-pay': jest.fn(),
    'deposit-visa-master': jest.fn(),
    'deposit-crypto': jest.fn()
  }
}));

const { DEPOSIT_PAYMENT_FORMS_MAP } = jest.requireMock(
  '../../PaymentMethodForms/constants'
);

describe('getFormByPaymentMethod', () => {
  it('should return null when paymentMethodId is null', () => {
    const result = getFormByPaymentMethod(null);

    expect(result).toBeNull();
  });

  it('should return null when paymentMethodId is undefined', () => {
    const result = getFormByPaymentMethod(
      undefined as unknown as PaymentMethodId
    );

    expect(result).toBeNull();
  });

  it('should return form when paymentMethodId exists in map', () => {
    const result = getFormByPaymentMethod('deposit-p2p');

    expect(result).toEqual(DEPOSIT_PAYMENT_FORMS_MAP['deposit-p2p']);
  });

  it('should return form for deposit-apple-pay', () => {
    const result = getFormByPaymentMethod('deposit-apple-pay');

    expect(result).toEqual(DEPOSIT_PAYMENT_FORMS_MAP['deposit-apple-pay']);
  });

  it('should return form for deposit-visa-master', () => {
    const result = getFormByPaymentMethod('deposit-visa-master');

    expect(result).toEqual(DEPOSIT_PAYMENT_FORMS_MAP['deposit-visa-master']);
  });

  it('should return form for deposit-crypto', () => {
    const result = getFormByPaymentMethod('deposit-crypto');

    expect(result).toEqual(DEPOSIT_PAYMENT_FORMS_MAP['deposit-crypto']);
  });

  it('should return null when paymentMethodId does not exist in map', () => {
    const result = getFormByPaymentMethod(
      'non-existent-method' as unknown as PaymentMethodId
    );

    expect(result).toBeNull();
  });

  it('should return null when paymentMethodId is empty string', () => {
    const result = getFormByPaymentMethod('' as unknown as PaymentMethodId);

    expect(result).toBeNull();
  });
});
