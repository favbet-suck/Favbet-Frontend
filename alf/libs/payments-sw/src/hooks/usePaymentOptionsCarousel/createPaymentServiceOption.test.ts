import { PAYMENT_TYPES } from '../../constants';
import { PaymentType } from '../../types/common';
import { PaymentService } from '../../types/paymentService';
import { createPaymentServiceOption } from './createPaymentServiceOption';

describe('createPaymentMethod', () => {
  it('should create a payment method with default values when activePaymentType is not WITHDRAW', () => {
    const paymentMethod: PaymentService<PaymentType> = {
      name: 'Visa/Mastercard',
      icon: 'visa_master.png',
      'icon-dark': 'visa_master-dark.png',
      serviceId: 123,
      currency: 'RON',
      token: { required: false },
      hasBonus: false
    };
    const activePaymentType = PAYMENT_TYPES.DEPOSIT;
    const expected = {
      name: 'Visa/Mastercard',
      icon: 'visa_master.png',
      iconDark: 'visa_master-dark.png',
      id: 123
    };
    const result = createPaymentServiceOption(activePaymentType)(paymentMethod);

    expect(result).toEqual(expected);
  });

  it('should create a payment method with withdraw values when activePaymentType is WITHDRAW', () => {
    const paymentMethod: PaymentService<PaymentType> = {
      name: 'Apple Pay',
      icon: 'applepay.png',
      'icon-dark': 'applepay-dark.png',
      serviceId: 456,
      withdraw: {
        name: 'Apple Pay',
        icon: 'applepay.png',
        'icon-dark': 'applepay-dark.png'
      },
      currency: 'RON',
      token: { required: false },
      hasBonus: false
    };
    const activePaymentType = PAYMENT_TYPES.WITHDRAW;
    const expected = {
      name: 'Apple Pay',
      icon: 'applepay.png',
      iconDark: 'applepay-dark.png',
      id: 456
    };
    const result = createPaymentServiceOption(activePaymentType)(paymentMethod);

    expect(result).toEqual(expected);
  });

  it('should create a payment method with default iconDark value when withdraw["icon-dark"] is not provided', () => {
    const paymentMethod: PaymentService<PaymentType> = {
      name: 'PayPal',
      icon: 'paypal.png',
      serviceId: 789,
      withdraw: {
        name: 'PayPal',
        icon: 'paypal.png'
      },
      currency: 'RON',
      token: { required: false },
      hasBonus: false
    };
    const activePaymentType = PAYMENT_TYPES.WITHDRAW;
    const expected = {
      name: 'PayPal',
      icon: 'paypal.png',
      iconDark: 'paypal.png',
      id: 789
    };

    const result = createPaymentServiceOption(activePaymentType)(paymentMethod);

    expect(result).toEqual(expected);
  });

  it('should create a payment method with default values when withdraw object is not provided', () => {
    const paymentMethod: PaymentService<PaymentType> = {
      name: 'Terminals',
      icon: 'terminals.png',
      serviceId: 123,
      currency: 'RON',
      token: { required: false },
      hasBonus: false
    };
    const activePaymentType = PAYMENT_TYPES.WITHDRAW;
    const expected = {
      name: 'Terminals',
      icon: 'terminals.png',
      iconDark: 'terminals.png',
      id: 123
    };

    const result = createPaymentServiceOption(activePaymentType)(paymentMethod);

    expect(result).toEqual(expected);
  });
});
