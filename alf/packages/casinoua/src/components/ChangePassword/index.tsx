import { ChangePassword as CoreChangePassword } from '@namespace/account';
import { passwordRulesList } from '../../constants/forms';

const ChangePassword = () => {
  return (
    <CoreChangePassword
      rulesList={passwordRulesList}
      isShowRulesOnChange={true}
    />
  );
};

export default ChangePassword;
