import patterns from '../re-patterns';
import { hasRulesError } from '.';

describe('hasRulesError', () => {
  it('should return result with default data', () => {
    const result = hasRulesError('data', undefined);
    expect(result).toEqual(false);
  });

  it('should return result with rules as simple rule', () => {
    const value = '111';

    const rules = [
      {
        rules: patterns.notNumber
      }
    ];

    const result = hasRulesError(value, rules);

    expect(result).toEqual(true);
  });
});
