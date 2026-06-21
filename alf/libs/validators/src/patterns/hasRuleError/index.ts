import { isBoolean } from 'lodash-es';
import { Rule } from '../types';

const hasRuleError = (
  value: string,
  rules: Rule | ((value: string, params?: unknown[]) => boolean),
  params?: unknown[]
): boolean => {
  let isValid = true;
  if (Array.isArray(rules)) {
    for (const rule of rules) {
      isValid = isValid && new RegExp(rule).test(value);
    }
  } else if (rules instanceof Function) {
    if (value) {
      isValid = rules(value, params);
    } else {
      isValid = false;
    }
  } else if (isBoolean(rules)) {
    isValid = rules;
  } else {
    isValid = new RegExp(rules).test(value);
  }

  return !isValid;
};

export default hasRuleError;
