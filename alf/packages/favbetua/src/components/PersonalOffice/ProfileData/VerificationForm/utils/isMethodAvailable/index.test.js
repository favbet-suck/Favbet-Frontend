import { isMethodAvailable } from '.';

describe('packages/favbetua/src/components/PersonalOffice/ProfileData/VerificationForm/utils/isMethodAvailable', () => {
  it('should return true when "availableMethods" including it', () => {
    const data = { availableMethods: ['bank_id'] };
    const method = { value: 'bank_id' };
    const predicate = isMethodAvailable(data);
    const result = predicate(method);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return false when "availableMethods" not including it', () => {
    const data = { availableMethods: [] };
    const method = { value: 'bank_id' };
    const predicate = isMethodAvailable(data);
    const result = predicate(method);
    const expected = false;

    expect(result).toBe(expected);
  });
});
