import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { usePaymentMode } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('usePaymentMode', () => {
  describe('when payments.paymentMode is paymentService', () => {
    beforeEach(() => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          paymentMode: 'paymentService'
        }
      });
    });

    it('should return paymentMode as paymentService', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.paymentMode).toBe('paymentService');
    });

    it('should return isPaymentServiceMode as true', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentServiceMode).toBe(true);
    });

    it('should return isPaymentMethodMode as false', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentMethodMode).toBe(false);
    });
  });

  describe('when payments.paymentMode is paymentMethod', () => {
    beforeEach(() => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          paymentMode: 'paymentMethod'
        }
      });
    });

    it('should return paymentMode as paymentMethod', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.paymentMode).toBe('paymentMethod');
    });

    it('should return isPaymentServiceMode as false', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentServiceMode).toBe(false);
    });

    it('should return isPaymentMethodMode as true', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentMethodMode).toBe(true);
    });
  });

  describe('when payments.paymentMode is not provided', () => {
    beforeEach(() => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {}
      });
    });

    it('should return default paymentMode as paymentService', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.paymentMode).toBe('paymentService');
    });

    it('should return isPaymentServiceMode as true', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentServiceMode).toBe(true);
    });

    it('should return isPaymentMethodMode as false', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentMethodMode).toBe(false);
    });
  });

  describe('when payments is not provided', () => {
    beforeEach(() => {
      (useOtherSettings as jest.Mock).mockReturnValue({});
    });

    it('should return default paymentMode as paymentService', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.paymentMode).toBe('paymentService');
    });

    it('should return isPaymentServiceMode as true', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentServiceMode).toBe(true);
    });

    it('should return isPaymentMethodMode as false', () => {
      const { result } = renderHook(() => usePaymentMode());

      expect(result.current.isPaymentMethodMode).toBe(false);
    });
  });
});
