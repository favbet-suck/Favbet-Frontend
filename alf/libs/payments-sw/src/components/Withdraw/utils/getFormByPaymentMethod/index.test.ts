import { PaymentMethodId } from '../../../../types/paymentMethodId';
import { getFormByPaymentMethod } from './index';

jest.mock('../../PaymentMethodForms/constants', () => ({
  WITHDRAW_PAYMENT_FORMS_MAP: {
    'withdrawal-p2p': jest.fn(),
    'withdrawal-visa-master': jest.fn(),
    'withdrawal-iban-transfer': jest.fn(),
    'withdrawal-crypto': jest.fn()
  }
}));

const { WITHDRAW_PAYMENT_FORMS_MAP } = jest.requireMock(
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
    const result = getFormByPaymentMethod('withdrawal-p2p');

    expect(result).toEqual(WITHDRAW_PAYMENT_FORMS_MAP['withdrawal-p2p']);
  });

  it('should return form for withdrawal-visa-master', () => {
    const result = getFormByPaymentMethod('withdrawal-visa-master');

    expect(result).toEqual(
      WITHDRAW_PAYMENT_FORMS_MAP['withdrawal-visa-master']
    );
  });

  it('should return form for withdrawal-iban-transfer', () => {
    const result = getFormByPaymentMethod('withdrawal-iban-transfer');

    expect(result).toEqual(
      WITHDRAW_PAYMENT_FORMS_MAP['withdrawal-iban-transfer']
    );
  });

  it('should return form for withdrawal-crypto', () => {
    const result = getFormByPaymentMethod('withdrawal-crypto');

    expect(result).toEqual(WITHDRAW_PAYMENT_FORMS_MAP['withdrawal-crypto']);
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
