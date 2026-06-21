import { isMethodVisible } from '.';

describe('packages/favbetua/src/components/PersonalOffice/ProfileData/VerificationForm/utils/isMethodVisible', () => {
  it('should return true for "bank_id" method w for "showBankIDForm" true', () => {
    const data = { showBankIDForm: true };
    const method = { value: 'bank_id' };
    const predicate = isMethodVisible(data);
    const result = predicate(method);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return false for "bank_id" method w "showBankIDForm" false', () => {
    const data = { showBankIDForm: false };
    const method = { value: 'bank_id' };
    const predicate = isMethodVisible(data);
    const result = predicate(method);
    const expected = false;

    expect(result).toBe(expected);
  });

  it('should return true for not "bank_id" method w for "showBankIDForm" true', () => {
    const data = { showBankIDForm: true };
    const method = { value: 'random' };
    const predicate = isMethodVisible(data);
    const result = predicate(method);
    const expected = true;

    expect(result).toBe(expected);
  });
});
