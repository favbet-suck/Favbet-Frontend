import { password } from '.';

describe('password validators', () => {
  describe('passwordLength', () => {
    it('should pass for length between 8 and 30', () => {
      const result = password.passwordLength.test('A1234567');
      const expected = true;

      expect(result).toBe(expected);
    });

    it('should fail for shorter than 8', () => {
      const result = password.passwordLength.test('1234567');
      const expected = false;

      expect(result).toBe(expected);
    });

    it('should fail for longer than 30', () => {
      const result = password.passwordLength.test('a'.repeat(31));
      const expected = false;

      expect(result).toBe(expected);
    });
  });

  describe('passwordDigitRequired', () => {
    it('should pass if at least one digit present', () => {
      const result = password.passwordDigitRequired.test('abc1');
      const expected = true;

      expect(result).toBe(expected);
    });

    it('should fail if no digits present', () => {
      const result = password.passwordDigitRequired.test('abcdef');
      const expected = false;

      expect(result).toBe(expected);
    });
  });

  describe('passwordMixedCaseLetters', () => {
    it('should pass with both lower and upper case letters', () => {
      const result = password.passwordMixedCaseLetters.test('Abc');
      const expected = true;

      expect(result).toBe(expected);
    });

    it('should fail if only lowercase', () => {
      const result = password.passwordMixedCaseLetters.test('abc');
      const expected = false;

      expect(result).toBe(expected);
    });

    it('should fail if only uppercase', () => {
      const result = password.passwordMixedCaseLetters.test('ABC');
      const expected = false;

      expect(result).toBe(expected);
    });
  });

  describe('passwordAllowedSymbols', () => {
    it('should pass for a string of multiple allowed symbols', () => {
      const result = password.passwordAllowedSymbols.test('!@#$%^&*()-_=+');

      expect(result).toEqual(true);
    });

    it('should fail for unallowed symbols ', () => {
      const result = password.passwordAllowedSymbols.test('\\€');

      expect(result).toEqual(false);
    });

    it('should pass if symbols are mixed with allowed letters/digits', () => {
      const result = password.passwordAllowedSymbols.test('A1!B2@');

      expect(result).toEqual(true);
    });

    it('should process quickly for long passwords with trailing space (no catastrophic backtracking)', () => {
      const longPasswordWithSpace =
        'Password12382347234823842384283482384238423423423 ';
      const startTime = Date.now();
      password.passwordAllowedSymbols.test(longPasswordWithSpace);
      const endTime = Date.now();

      expect(endTime - startTime).toBeLessThan(100);
    });
  });

  describe('latinLetters', () => {
    it('should return true for a string with only Latin letters', () => {
      const result = password.latinLetters('Password');

      expect(result).toEqual(true);
    });

    it('should return true for a string with Latin letters and digits', () => {
      const result = password.latinLetters('Password123');

      expect(result).toEqual(true);
    });

    it('should return false for a string with only digits', () => {
      const result = password.latinLetters('12345');

      expect(result).toEqual(false);
    });

    it('should return false for a string with Cyrillic letters', () => {
      const result = password.latinLetters('Пароль');

      expect(result).toEqual(false);
    });

    it('should return false for a string with mixed Latin and Cyrillic letters', () => {
      const result = password.latinLetters('PasswordПароль');

      expect(result).toEqual(false);
    });

    it('should return false for a string with Arabic letters', () => {
      const result = password.latinLetters('مرحبا');

      expect(result).toEqual(false);
    });

    it('should return false for an empty string', () => {
      const result = password.latinLetters('');

      expect(result).toEqual(false);
    });

    it('should return true for a string with Latin letters and symbols', () => {
      const result = password.latinLetters('Password!!!');

      expect(result).toEqual(true);
    });

    it('should return false if string contains unicode outside Latin (like ö)', () => {
      const result = password.latinLetters('Passwörd1');

      expect(result).toEqual(false);
    });
  });
});
