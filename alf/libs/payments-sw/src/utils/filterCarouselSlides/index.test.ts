import { APPLE_PAY_SCRIPT_INJECTION_STATUSES } from '../../store';
import { PaymentOptionSlide } from '../../types/paymentService';
import { filterCarouselSlides } from './index';

describe('filterCarouselSlides', () => {
  describe('when Apple Pay script is injecting', () => {
    it('should return empty array', () => {
      const paymentOptions: PaymentOptionSlide[] = [
        { name: 'Bank Card', id: 10040 },
        { name: 'Apple Pay', id: 10124 },
        { name: 'Google Pay', id: 10122 }
      ];

      const result = filterCarouselSlides({
        paymentOptions,
        applePayScriptInjectionStatus:
          APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTING,
        isApplePayAvailableViaExternalScript: false,
        isApplePayAvailableViaNativeAPI: false
      });

      expect(result).toEqual([]);
    });
  });

  describe('when Apple Pay script is not injecting', () => {
    describe('Apple Pay availability scenarios', () => {
      it('should exclude Apple Pay services when neither external script nor native API is available', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Apple Pay Direct', id: 10214 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        const serviceIds = result.map((method) => method.id);

        expect(serviceIds).toEqual([10040, 10122, 106]);
      });

      it('should include Apple Pay services when external script is available', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Apple Pay Direct', id: 10214 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: true,
          isApplePayAvailableViaNativeAPI: false
        });

        const serviceIds = result.map((method) => method.id);

        expect(serviceIds).toEqual([10040, 10124, 10214, 10122, 106]);
      });

      it('should include Apple Pay services when native API is available', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Apple Pay Direct', id: 10214 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: true
        });

        const serviceIds = result.map((method) => method.id);

        expect(serviceIds).toEqual([10040, 10124, 10214, 106]);
      });
    });

    describe('Google Pay exclusion scenarios', () => {
      it('should exclude Google Pay when Apple Pay native API is available', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Apple Pay Direct', id: 10214 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: true
        });

        const serviceIds = result.map((method) => method.id);

        expect(serviceIds).toEqual([10040, 10124, 10214, 106]);
      });

      it('should include Google Pay when Apple Pay native API is not available', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Apple Pay Direct', id: 10214 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        const serviceIds = result.map((method) => method.id);

        expect(serviceIds).toEqual([10040, 10122, 106]);
      });
    });

    describe('edge cases', () => {
      it('should handle undefined paymentOptions by returning empty array', () => {
        const result = filterCarouselSlides({
          paymentOptions: undefined,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        expect(result).toEqual([]);
      });

      it('should handle empty paymentOptions array', () => {
        const result = filterCarouselSlides({
          paymentOptions: [],
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        expect(result).toEqual([]);
      });

      it('should handle payment methods with undefined id', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Service 1' },
          { name: 'Service 2', id: 10040 },
          { name: 'Service 3' }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        expect(result).toEqual([
          { name: 'Service 1' },
          { name: 'Service 2', id: 10040 },
          { name: 'Service 3' }
        ]);
      });
    });

    describe('all Apple Pay script injection statuses', () => {
      it('should work with IDLE status', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        const serviceIds = result.map((method) => method.id);
        expect(serviceIds).toEqual([10040, 10122, 106]);
      });

      it('should work with INJECTED status', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.INJECTED,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        const serviceIds = result.map((method) => method.id);
        expect(serviceIds).toEqual([10040, 10122, 106]);
      });

      it('should work with FAILED status', () => {
        const paymentOptions: PaymentOptionSlide[] = [
          { name: 'Bank Card', id: 10040 },
          { name: 'Apple Pay', id: 10124 },
          { name: 'Google Pay', id: 10122 },
          { name: 'Skrill', id: 106 }
        ];

        const result = filterCarouselSlides({
          paymentOptions,
          applePayScriptInjectionStatus:
            APPLE_PAY_SCRIPT_INJECTION_STATUSES.FAILED,
          isApplePayAvailableViaExternalScript: false,
          isApplePayAvailableViaNativeAPI: false
        });

        const serviceIds = result.map((method) => method.id);
        expect(serviceIds).toEqual([10040, 10122, 106]);
      });
    });
  });
});
