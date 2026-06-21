import { password } from '@alf/validators';
import { Rule } from '../../../../../../types';
import { getRuleState } from '../getRuleState';
import { getRuleDisplayState } from './index';

jest.mock('../getRuleState', () => ({
  getRuleState: jest.fn()
}));

const baseRule: Rule = {
  label: 'rule_label',
  rules: 'allChars'
};

describe('getRuleDisplayState', () => {
  it('should return ruleState and shouldDisplay=true for default rules', () => {
    jest.mocked(getRuleState).mockReturnValue('default');

    const result = getRuleDisplayState({
      rule: baseRule,
      value: 'test',
      withError: true
    });

    expect(result).toEqual({ ruleState: 'default', shouldDisplay: true });
  });

  it('should handle passwordAllowedSymbols when value is empty', () => {
    jest.mocked(getRuleState).mockReturnValue('error');

    const rule: Rule = {
      ...baseRule,
      rules: password.passwordAllowedSymbols
    };

    const result = getRuleDisplayState({
      rule,
      value: '',
      withError: true
    });

    expect(result).toEqual({
      ruleState: expect.any(String),
      shouldDisplay: false
    });
  });

  it('should handle passwordAllowedSymbols when ruleState !== error', () => {
    jest.mocked(getRuleState).mockReturnValue('success');

    const rule = {
      ...baseRule,
      rules: password.passwordAllowedSymbols
    };

    const result = getRuleDisplayState({
      rule,
      value: 'abc',
      withError: true
    });

    expect(result.shouldDisplay).toEqual(false);
  });

  it('should handle passwordAllowedSymbols when ruleState === error and value not empty', () => {
    jest.mocked(getRuleState).mockReturnValue('error');
    const rule = {
      ...baseRule,
      rules: password.passwordAllowedSymbols
    };

    const result = getRuleDisplayState({
      rule,
      value: 'abc',
      withError: true
    });

    expect(result).toEqual({ ruleState: 'error', shouldDisplay: true });
  });
});
