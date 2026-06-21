import hasRuleError from '../hasRuleError';
import { HasRulesErrorFunction, RuleGroup } from './types';

export type { RuleGroup };

export const hasRulesError: HasRulesErrorFunction = (value, ruleList) => {
  if (!value || !ruleList || ruleList.length === 0) {
    return false;
  }

  return ruleList.some((rule) => hasRuleError(value, rule.rules));
};
