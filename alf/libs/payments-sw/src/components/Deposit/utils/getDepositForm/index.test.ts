import { PAYMENT_TYPES } from '../../../../constants';
import { PaymentMethodId } from '../../../../types/paymentMethodId';
import { getDepositForm } from './index';

const mockGetFormByPaymentMethod = jest.fn();
const mockGetFormByService = jest.fn();
const mockGetKeyByServiceId = jest.fn();

jest.mock('../getFormByPaymentMethod', () => ({
  getFormByPaymentMethod: (...args: unknown[]) =>
    mockGetFormByPaymentMethod(...args)
}));

jest.mock('../getFormByService', () => ({
  getFormByService: (...args: unknown[]) => mockGetFormByService(...args)
}));

jest.mock('../../../../utils/getKeyByServiceId', () => ({
  getKeyByServiceId: (...args: unknown[]) => mockGetKeyByServiceId(...args)
}));

jest.mock('../../../../constants', () => ({
  PAYMENT_TYPES: {
    DEPOSIT: 'deposit',
    WITHDRAW: 'withdraw'
  }
}));

describe('getDepositForm', () => {
  beforeEach(() => {
    mockGetKeyByServiceId.mockReturnValue('EPAY');
  });

  describe('when activePaymentType is not DEPOSIT', () => {
    it('should return null for WITHDRAW type', () => {
      const result = getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: null,
        activeServiceId: null
      });

      expect(result).toBeNull();
    });

    it('should not call getFormByPaymentMethod for WITHDRAW type', () => {
      getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: null,
        activeServiceId: null
      });

      expect(mockGetFormByPaymentMethod).not.toHaveBeenCalled();
    });

    it('should not call getFormByService for WITHDRAW type', () => {
      getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: null,
        activeServiceId: null
      });

      expect(mockGetFormByService).not.toHaveBeenCalled();
    });

    it('should not call getKeyByServiceId for WITHDRAW type', () => {
      getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: null,
        activeServiceId: null
      });

      expect(mockGetKeyByServiceId).not.toHaveBeenCalled();
    });

    it('should return null for null payment type', () => {
      const result = getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: null,
        activePaymentMethodId: null,
        activeServiceId: null
      });

      expect(result).toBeNull();
    });
  });

  describe('when isPaymentMethodMode is true', () => {
    it('should call getFormByPaymentMethod with activePaymentMethodId', () => {
      const mockForm = jest.fn();
      mockGetFormByPaymentMethod.mockReturnValue(mockForm);

      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: null
      });

      expect(mockGetFormByPaymentMethod).toHaveBeenCalledWith('deposit-p2p');
    });

    it('should not call getFormByService in payment method mode', () => {
      const mockForm = jest.fn();
      mockGetFormByPaymentMethod.mockReturnValue(mockForm);

      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: null
      });

      expect(mockGetFormByService).not.toHaveBeenCalled();
    });

    it('should not call getKeyByServiceId in payment method mode', () => {
      const mockForm = jest.fn();
      mockGetFormByPaymentMethod.mockReturnValue(mockForm);

      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: null
      });

      expect(mockGetKeyByServiceId).not.toHaveBeenCalled();
    });

    it('should return form from getFormByPaymentMethod', () => {
      const mockForm = jest.fn();
      mockGetFormByPaymentMethod.mockReturnValue(mockForm);

      const result = getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: null
      });

      expect(result).toEqual(mockForm);
    });

    it('should call getFormByPaymentMethod with non-existent method id', () => {
      mockGetFormByPaymentMethod.mockReturnValue(null);

      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'non-existent' as unknown as PaymentMethodId,
        activeServiceId: null
      });

      expect(mockGetFormByPaymentMethod).toHaveBeenCalledWith('non-existent');
    });

    it('should return null when getFormByPaymentMethod returns null', () => {
      mockGetFormByPaymentMethod.mockReturnValue(null);

      const result = getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'non-existent' as unknown as PaymentMethodId,
        activeServiceId: null
      });

      expect(result).toBeNull();
    });

    it('should call getFormByPaymentMethod with null when activePaymentMethodId is null', () => {
      mockGetFormByPaymentMethod.mockReturnValue(null);

      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: null,
        activeServiceId: null
      });

      expect(mockGetFormByPaymentMethod).toHaveBeenCalledWith(null);
    });

    it('should return null when activePaymentMethodId is null', () => {
      mockGetFormByPaymentMethod.mockReturnValue(null);

      const result = getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: null,
        activeServiceId: null
      });

      expect(result).toBeNull();
    });
  });

  describe('edge cases', () => {
    it('should return null when payment type is WITHDRAW even in payment method mode', () => {
      const result = getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: 6000
      });

      expect(result).toBeNull();
    });

    it('should not call getFormByPaymentMethod when payment type is WITHDRAW', () => {
      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: 6000
      });

      expect(mockGetFormByPaymentMethod).not.toHaveBeenCalled();
    });

    it('should not call getFormByService when payment type is WITHDRAW', () => {
      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: 6000
      });

      expect(mockGetFormByService).not.toHaveBeenCalled();
    });

    it('should not call getKeyByServiceId when payment type is WITHDRAW', () => {
      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.WITHDRAW,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: 6000
      });

      expect(mockGetKeyByServiceId).not.toHaveBeenCalled();
    });

    it('should call getFormByPaymentMethod with deposit-crypto in payment method mode', () => {
      const mockForm = jest.fn();
      mockGetFormByPaymentMethod.mockReturnValue(mockForm);

      getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-crypto',
        activeServiceId: 6000
      });

      expect(mockGetFormByPaymentMethod).toHaveBeenCalledWith('deposit-crypto');
    });

    it('should return form in payment method mode with valid parameters', () => {
      const mockForm = jest.fn();
      mockGetFormByPaymentMethod.mockReturnValue(mockForm);

      const result = getDepositForm({
        isPaymentMethodMode: true,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-crypto',
        activeServiceId: 6000
      });

      expect(result).toEqual(mockForm);
    });

    it('should call getKeyByServiceId with service id in service mode', () => {
      const mockForm = jest.fn();
      mockGetKeyByServiceId.mockReturnValue('SKRILL');
      mockGetFormByService.mockReturnValue(mockForm);

      getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: 106
      });

      expect(mockGetKeyByServiceId).toHaveBeenCalledWith(106);
    });

    it('should call getFormByService with SKRILL in service mode', () => {
      const mockForm = jest.fn();
      mockGetKeyByServiceId.mockReturnValue('SKRILL');
      mockGetFormByService.mockReturnValue(mockForm);

      getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: 106
      });

      expect(mockGetFormByService).toHaveBeenCalledWith('SKRILL');
    });

    it('should return form in service mode with valid parameters', () => {
      const mockForm = jest.fn();
      mockGetKeyByServiceId.mockReturnValue('SKRILL');
      mockGetFormByService.mockReturnValue(mockForm);

      const result = getDepositForm({
        isPaymentMethodMode: false,
        activePaymentType: PAYMENT_TYPES.DEPOSIT,
        activePaymentMethodId: 'deposit-p2p',
        activeServiceId: 106
      });

      expect(result).toEqual(mockForm);
    });
  });
});
