import { PasswordRecovery as CorePasswordRecovery } from '@namespace/auth';
import { passwordRulesList } from '../../constants/forms';

import styles from './index.module.css';

const PasswordRecovery = ({ id }) => (
  <CorePasswordRecovery
    id={id}
    isHeader={false}
    className={styles.wrapper}
    showCloseSection={true}
    showSupportSection={true}
    rulesList={passwordRulesList}
  />
);

export default PasswordRecovery;
