import { passValidationRulesList, rePatterns } from '@alf/validators';
import { Rule } from '../../types';

type ProcessFn = (message: string, params?: string[]) => string;

type RuleFunction = (value: string, ...args: unknown[]) => boolean;

export type ValidationRule = Omit<Rule, 'label'> & {
  label: string | [string, string[]];
  params?: unknown;
};

export type PreparedRule = {
  label: string;
  rules: RegExp | string | boolean | string[] | RuleFunction;
  params?: unknown[];
};

const isRulesFunction = (rules: unknown): rules is RuleFunction => {
  return typeof rules === 'function';
};

const prepareLabel = (
  label: ValidationRule['label'],
  process: ProcessFn
): string =>
  Array.isArray(label) ? process(label[0], label[1]) : process(label);

const prepareRules = (
  rules: ValidationRule['rules']
): RegExp | string | boolean | string[] | RuleFunction => {
  if (rules instanceof RegExp) {
    return rules;
  }

  if (isRulesFunction(rules)) {
    return rules;
  }

  if (typeof rules === 'string') {
    const pattern = rePatterns[rules];
    return (pattern ?? rules) as PreparedRule['rules'];
  }

  if (typeof rules === 'boolean' || Array.isArray(rules)) {
    return rules;
  }

  return false;
};

export const rulesPassConverter = (
  process: ProcessFn,
  rulesList: ValidationRule[] = passValidationRulesList as ValidationRule[]
): PreparedRule[] =>
  rulesList.map((validationRule) => {
    const label = prepareLabel(validationRule.label, process);
    const rules = prepareRules(validationRule.rules);

    if (rules instanceof Function) {
      const { params } = validationRule;
      return { label, rules, ...(params ? { params } : {}) };
    }

    return { label, rules };
  });

export const passwordRules = (
  process: ProcessFn,
  rulesList?: ValidationRule[],
  extRules: PreparedRule[] = []
): PreparedRule[] => [...rulesPassConverter(process, rulesList), ...extRules];
