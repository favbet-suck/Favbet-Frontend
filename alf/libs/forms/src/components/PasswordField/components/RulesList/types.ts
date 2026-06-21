import { RULE_STATES } from './constants';

export type RuleState = (typeof RULE_STATES)[keyof typeof RULE_STATES];
