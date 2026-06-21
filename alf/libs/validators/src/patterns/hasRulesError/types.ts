import { Rule } from '../types';

export type RuleGroup = { rules: Rule };

export type HasRulesErrorFunction = (
  value: string,
  ruleList?: RuleGroup[] | undefined
) => boolean;
