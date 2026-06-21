import { normalizePaymentServices } from './index';

describe('normalizePaymentServices', () => {
  it('should return proper object structure', () => {
    const serviceId = 10096;
    const paymentSerice = {
      serviceId,
      currency: 'USD',
      hasBonus: false,
      icon: '/icon.png',
      name: 'Test',
      token: { required: false }
    };
    const userDefaultPaymentServices = {
      withdraw: [],
      deposit: [paymentSerice],
      depositFiat: [],
      withdrawFiat: []
    };
    const currency = 'USD';

    const servicesDescriptionList = { [serviceId]: paymentSerice };
    const userPaymentServices = normalizePaymentServices(
      userDefaultPaymentServices,
      servicesDescriptionList,
      currency
    );

    expect(userPaymentServices).toEqual(
      expect.objectContaining({
        withdraw: {
          ids: expect.not.arrayContaining([serviceId]),
          data: expect.anything()
        },
        deposit: {
          ids: expect.arrayContaining([serviceId]),
          data: expect.anything()
        }
      })
    );
  });

  describe('providers parameter', () => {
    it('should map providers with icons from cryptoConfig', () => {
      const providers = [
        { providerId: 'moonpay', providerTxt: 'MoonPay' },
        { providerId: 'alchemypay', providerTxt: 'AlchemyPay' },
        { providerId: 'banxa', providerTxt: 'Banxa' }
      ];

      const cryptoConfig = {
        providers: [
          { providerId: 'moonpay', icon: '/moonpay-icon.png' },
          { providerId: 'alchemypay', icon: '/alchemypay-icon.png' }
        ]
      };

      const paymentData = {
        providers,
        withdraw: [],
        deposit: [],
        depositFiat: [],
        withdrawFiat: []
      };

      const result = normalizePaymentServices(
        paymentData,
        {},
        'USD',
        cryptoConfig
      );

      expect(result.providers).toEqual([
        {
          providerId: 'moonpay',
          providerTxt: 'MoonPay',
          icon: '/moonpay-icon.png'
        },
        {
          providerId: 'alchemypay',
          providerTxt: 'AlchemyPay',
          icon: '/alchemypay-icon.png'
        },
        { providerId: 'banxa', providerTxt: 'Banxa', icon: undefined }
      ]);
    });

    it('should handle providers without cryptoConfig', () => {
      const providers = [
        { providerId: 'moonpay', providerTxt: 'MoonPay' },
        { providerId: 'banxa', providerTxt: 'Banxa' }
      ];

      const paymentData = {
        providers,
        withdraw: [],
        deposit: [],
        depositFiat: [],
        withdrawFiat: []
      };

      const result = normalizePaymentServices(paymentData, {}, 'USD');

      expect(result.providers).toEqual([
        { providerId: 'moonpay', providerTxt: 'MoonPay', icon: undefined },
        { providerId: 'banxa', providerTxt: 'Banxa', icon: undefined }
      ]);
    });

    it('should handle empty providers array', () => {
      const paymentData = {
        providers: [],
        withdraw: [],
        deposit: [],
        depositFiat: [],
        withdrawFiat: []
      };

      const cryptoConfig = {
        providers: [{ providerId: 'moonpay', icon: '/moonpay-icon.png' }]
      };

      const result = normalizePaymentServices(
        paymentData,
        {},
        'USD',
        cryptoConfig
      );

      expect(result.providers).toEqual([]);
    });
  });
});
