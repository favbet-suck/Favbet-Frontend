import { ChangePassword as CoreChangePassword } from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';
import { getPasswordRulesList } from '../../constants/forms';

import styles from './index.module.css';

const ChangePassword = () => {
  const { minMaxUserPasswordLength } = useOtherSettings();
  return (
    <CoreChangePassword
      rulesList={getPasswordRulesList(minMaxUserPasswordLength)}
      isShowRulesOnChange={true}
      styles={{
        formStyles: styles.form,
        fieldWrapStyles: styles.fieldWrap,
        rulesListWrapper: styles.rulesListWrapper,
        rulesListContent: styles.rulesListContent
      }}
    />
  );
};

export default ChangePassword;
