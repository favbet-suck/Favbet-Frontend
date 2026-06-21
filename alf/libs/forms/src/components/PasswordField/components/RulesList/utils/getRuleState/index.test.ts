import { hasRuleError } from '@alf/validators';
import { Rule } from '../../../../../../types';
import { RULE_STATES } from '../../constants';
import { getRuleState } from '.';

jest.mock('@alf/validators', () => ({
  hasRuleError: jest.fn()
}));

const mockedHasRuleError = hasRuleError as jest.MockedFunction<
  typeof hasRuleError
>;

describe('libs/forms/PasswordField/RulesList/getRuleState', () => {
  const baseRule: Rule = { rules: 'charAndNumber', label: '' };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return "error" when rule fails and "withError" is true', () => {
    mockedHasRuleError.mockReturnValue(true);

    const result = getRuleState({
      withError: true,
      value: 'test',
      rule: baseRule
    });

    expect(result).toBe(RULE_STATES.error);
  });

  it('should return "default" when rule fails and "withError" is false', () => {
    mockedHasRuleError.mockReturnValue(true);

    const result = getRuleState({
      withError: false,
      value: 'test',
      rule: baseRule
    });

    expect(result).toBe(RULE_STATES.default);
  });

  it('should return "success" when rule passes', () => {
    mockedHasRuleError.mockReturnValue(false);

    const result = getRuleState({
      withError: true,
      value: 'valid',
      rule: baseRule
    });

    expect(result).toBe(RULE_STATES.success);
  });

  it('should call hasRuleError with empty string when value is falsy', () => {
    mockedHasRuleError.mockReturnValue(true);

    getRuleState({
      withError: true,
      value: '',
      rule: baseRule
    });

    expect(mockedHasRuleError).toHaveBeenCalledWith(
      '',
      baseRule.rules,
      baseRule.params
    );
  });
});
