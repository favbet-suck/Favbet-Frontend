import { ChangePassword as CoreChangePassword } from '@namespace/account';
import { passwordRulesList } from '../../constants/forms';

import styles from './index.module.css';

const ChangePassword = () => {
  return (
    <CoreChangePassword
      rulesList={passwordRulesList}
      isShowRulesOnChange={true}
      config={{
        buttonSize: 'xl'
      }}
      styles={{
        wrapperClassName: styles.wrapperClassName,
        formStyles: styles.form
      }}
    />
  );
};

export default ChangePassword;
