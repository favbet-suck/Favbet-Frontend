import { ChangePassword as CoreChangePassword } from '@namespace/account';
import { getPasswordRulesList } from '../../constants/forms';

const ChangePassword = () => {
  return <CoreChangePassword getPasswordRulesList={getPasswordRulesList} />;
};

export default ChangePassword;
