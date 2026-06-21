import { apiRoutes } from './apiRoutes';

describe('apiRoutes', () => {
  describe('deposit', () => {
    it('returns correct URL when isNodePayments is true', () => {
      const result = apiRoutes.deposit({ isNodePayments: true, userId: 123 });
      expect(result).toEqual('/service/payments/v1/deposit');
    });

    it('returns correct URL when isNodePayments is false', () => {
      const result = apiRoutes.deposit({ isNodePayments: false, userId: 123 });
      expect(result).toEqual('/accounting/api/v1/users/123/payments/deposit');
    });

    it('uses default version v1 when version is not specified and isNodePayments is true', () => {
      const result = apiRoutes.deposit({ isNodePayments: true, userId: 123 });
      expect(result).toEqual('/service/payments/v1/deposit');
    });

    it('uses custom version when specified and isNodePayments is true', () => {
      const result = apiRoutes.deposit({
        isNodePayments: true,
        userId: 123,
        version: 'v2'
      });
      expect(result).toEqual('/service/payments/v2/deposit');
    });

    it('ignores version parameter when isNodePayments is false', () => {
      const result = apiRoutes.deposit({
        isNodePayments: false,
        userId: 123,
        version: 'v2'
      });
      expect(result).toEqual('/accounting/api/v1/users/123/payments/deposit');
    });
  });

  describe('withdraw', () => {
    it('returns correct URL when isNodePayments is true', () => {
      const result = apiRoutes.withdraw({ isNodePayments: true, userId: 123 });
      expect(result).toEqual('/service/payments/v1/withdrawal');
    });

    it('returns correct URL when isNodePayments is false', () => {
      const result = apiRoutes.withdraw({ isNodePayments: false, userId: 123 });
      expect(result).toEqual('/accounting/api/v1/users/123/payments/withdraw');
    });

    it('uses default version v1 when version is not specified and isNodePayments is true', () => {
      const result = apiRoutes.withdraw({ isNodePayments: true, userId: 123 });
      expect(result).toEqual('/service/payments/v1/withdrawal');
    });

    it('uses custom version when specified and isNodePayments is true', () => {
      const result = apiRoutes.withdraw({
        isNodePayments: true,
        userId: 123,
        version: 'v2'
      });
      expect(result).toEqual('/service/payments/v2/withdrawal');
    });

    it('ignores version parameter when isNodePayments is false', () => {
      const result = apiRoutes.withdraw({
        isNodePayments: false,
        userId: 123,
        version: 'v2'
      });
      expect(result).toEqual('/accounting/api/v1/users/123/payments/withdraw');
    });
  });
});
