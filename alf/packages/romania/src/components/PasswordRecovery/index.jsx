import { PasswordRecovery as CorePasswordRecovery } from '@namespace/auth';
import { passwordRulesList } from '../../constants/forms';
import { passwordRecoveryStepsMap } from './passwordRecoveryStepsMap';

import styles from './index.module.css';

const PasswordRecovery = ({ id }) => (
  <CorePasswordRecovery
    id={id}
    isHeader={false}
    className={styles.wrapper}
    showCloseSection={true}
    showSupportSection={false}
    rulesList={passwordRulesList}
    componentsMap={passwordRecoveryStepsMap}
  />
);

export default PasswordRecovery;
