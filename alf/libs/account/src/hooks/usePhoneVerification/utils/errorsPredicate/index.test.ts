import { errorPredicates } from '.';

describe('libs/account/src/hooks/usePhoneVerification/utils/errorsPredicate', () => {
  describe('isNumberDuplicateError', () => {
    it('returns true if reason matches PHONE_NUMBER_DUPLICATE_ERROR', () => {
      const data = { reason: 'phone_is_in_use_by_other_user' };
      const result = errorPredicates.isNumberDuplicateError(data);
      const expected = true;

      expect(result).toBe(expected);
    });

    it('returns false if reason does not match', () => {
      const data = { reason: 'some_other_error' };
      const result = errorPredicates.isNumberDuplicateError(data);
      const expected = false;

      expect(result).toBe(expected);
    });

    it('returns false if reason is an object', () => {
      const data = { reason: { rest_time: 123 } };
      const result = errorPredicates.isNumberDuplicateError(data);
      const expected = false;

      expect(result).toBe(expected);
    });
  });

  describe('isVerificationLockedError', () => {
    it('returns true if reason is an object with rest_time', () => {
      const data = { reason: { rest_time: 123 } };
      const result = errorPredicates.isVerificationLockedError(data);
      const expected = true;

      expect(result).toBe(expected);
    });

    it('returns false if reason is an object without rest_time', () => {
      const data = { reason: {} };
      const result = errorPredicates.isVerificationLockedError(data);
      const expected = false;

      expect(result).toBe(expected);
    });

    it('returns false if reason is a string', () => {
      const data = { reason: 'some_error' };
      const result = errorPredicates.isVerificationLockedError(data);
      const expected = false;

      expect(result).toBe(expected);
    });

    it('returns false if reason is undefined', () => {
      const data = {};
      const result = errorPredicates.isVerificationLockedError(data);
      const expected = false;

      expect(result).toBe(expected);
    });
  });
});
