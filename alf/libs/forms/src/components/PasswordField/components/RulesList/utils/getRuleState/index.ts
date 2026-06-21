import { hasRuleError } from '@alf/validators';
import { type PreparedRule } from '../../../../../../utils/password';
import { RULE_STATES } from '../../constants';

type GetRuleStateFn = (args: {
  withError: boolean;
  value: string | null;
  rule: PreparedRule;
}) => keyof typeof RULE_STATES;

export const getRuleState: GetRuleStateFn = ({ withError, value, rule }) => {
  const isFailed = hasRuleError(value || '', rule.rules, rule.params);

  if (isFailed) {
    return withError ? RULE_STATES.error : RULE_STATES.default;
  }

  return RULE_STATES.success;
};
