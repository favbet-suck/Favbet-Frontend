import { apiRoutes } from './apiRoutes';

describe('apiRoutes', () => {
  describe('pans', () => {
    it('returns correct URL without intent parameter', () => {
      const result = apiRoutes.pans(123);
      expect(result).toEqual('/accounting/api/v1/users/123/payments/pans');
    });

    it('returns correct URL with intent parameter', () => {
      const result = apiRoutes.pans(123, 'withdrawal');
      expect(result).toEqual(
        '/accounting/api/v1/users/123/payments/pans?intent=withdrawal'
      );
    });

    it('returns correct URL with different userId', () => {
      const result = apiRoutes.pans(456, 'deposit');
      expect(result).toEqual(
        '/accounting/api/v1/users/456/payments/pans?intent=deposit'
      );
    });
  });
});
