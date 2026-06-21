import patterns from '../re-patterns';
import { Rule } from '../types';
import hasRuleError from './index';

describe('hasRuleError', () => {
  it('should return result with rules as array', () => {
    const value = 'test';
    const rules: Rule = patterns.latinSymbols;
    const result = hasRuleError(value, rules);
    const expected = false;

    expect(result).toEqual(expected);
  });

  it('should return result with rules as boolean', () => {
    const value = 'test';
    const rules = false;
    const result = hasRuleError(value, rules);
    const expected = true;

    expect(result).toEqual(expected);
  });

  it('should return result with rules as simple rule', () => {
    const value = 'test1';
    const rules = patterns.onlyNumbers;
    const result = hasRuleError(value, rules);
    const expected = true;

    expect(result).toEqual(expected);
  });
});
