import { ChangePassword as CoreChangePassword } from '@namespace/account';
import { getPasswordRulesList } from '../../constants/forms';

import styles from './index.module.css';

const ChangePassword = () => {
  const passwordRulesList = getPasswordRulesList();

  return (
    <CoreChangePassword
      isShowRulesOnChange={true}
      rulesList={passwordRulesList}
      styles={{ formStyles: styles.form }}
    />
  );
};

export default ChangePassword;
