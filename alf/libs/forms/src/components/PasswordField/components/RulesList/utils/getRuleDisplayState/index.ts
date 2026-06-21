import { isEqual } from 'lodash-es';
import { password } from '@alf/validators';
import { PreparedRule } from '../../../../../../utils/password';
import { getRuleState } from '../getRuleState';

type GetRuleState = {
  withError: boolean;
  value: string | null;
  rule: PreparedRule;
};

export const getRuleDisplayState = ({
  rule,
  value,
  withError
}: GetRuleState) => {
  let ruleState = getRuleState({ withError, value, rule });

  if (isEqual(rule.rules, password.passwordAllowedSymbols)) {
    const isValueEmpty = value === '' || value === null;
    ruleState = getRuleState({ withError: !isValueEmpty, value, rule });

    if (ruleState !== 'error' || isValueEmpty) {
      return { ruleState, shouldDisplay: false };
    }
  }

  return { ruleState, shouldDisplay: true };
};
