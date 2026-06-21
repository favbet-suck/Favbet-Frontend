import { RuleGroup } from '../../../patterns';
import { passwordVarious } from './index';

type Rule = {
  validate: (value: unknown) => boolean;
};

describe('validators/passwordVarious', () => {
  const DEFAULT_MESSAGE = 'validators.validationError';

  it('should call correctly with default value', () => {
    const result = passwordVarious([], DEFAULT_MESSAGE, {} as Rule, 'validate');

    expect(result).toEqual({});
  });

  it('should return valid object with passed "textRules"', () => {
    const textRules = [{}] as RuleGroup[];

    const result = passwordVarious(
      textRules,
      DEFAULT_MESSAGE,
      {} as Rule,
      'validate'
    );

    expect(result).toHaveProperty('validate');
    expect(typeof result.validate).toBe('function');
  });

  it('should call "validate" with passed "textRules" & "rules"', () => {
    const mockValidate = jest.fn<boolean, [unknown]>(() => true);

    const textRules = [true] as unknown as RuleGroup[];
    const rules: Rule = { validate: mockValidate };
    const MESSAGE = 'random-message';

    const validation = passwordVarious(textRules, MESSAGE, rules, 'validate');

    validation.validate(MESSAGE);

    expect(mockValidate).toHaveBeenNthCalledWith(1, MESSAGE);
  });

  it('should return true with empty passed "rules"', () => {
    const textRules = [true] as unknown as RuleGroup[];
    const MESSAGE = 'random-message';

    const validation = passwordVarious(
      textRules,
      MESSAGE,
      {} as Rule,
      'validate'
    );

    const result = validation.validate(MESSAGE);

    expect(result).toBe(true);
  });

  it('should return result with passed "rules" & called "validate_40"', () => {
    const VALIDATE_RETURN = true;

    const mockValidate = jest.fn<boolean, [unknown]>(() => VALIDATE_RETURN);

    const textRules = [false] as unknown as RuleGroup[];
    const rules: Rule = { validate: mockValidate };

    const validation = passwordVarious(
      textRules,
      DEFAULT_MESSAGE,
      rules,
      'validate_40'
    );

    const result = validation.validate_40('test');

    expect(result).toBe(VALIDATE_RETURN);
  });

  it('should return error message with passed "rules" & called "validate"', () => {
    const textRules = [{ rules: false }] as unknown as RuleGroup[];
    const ERROR_MESSAGE = 'random-message';

    const validation = passwordVarious(
      textRules,
      ERROR_MESSAGE,
      {} as Rule,
      'validate'
    );

    const result = validation.validate(true);

    expect(result).toBe(ERROR_MESSAGE);
  });
});
