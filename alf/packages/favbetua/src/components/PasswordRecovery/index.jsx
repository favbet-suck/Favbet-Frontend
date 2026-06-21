import { useCallback, useState } from 'react';
import { PasswordRecovery as CorePasswordRecovery } from '@namespace/auth';
import { passwordRulesList } from '../../constants/forms';
import { passwordRecoveryStepsMap } from './components/passwordRecoveryStepsMap';
import { withStep1ConfigMapper } from './utils/withStep1ConfigMapper';

import styles from './index.module.css';

const PasswordRecovery = ({ id }) => {
  const [stepperID, setStepperID] = useState('phoneSteps');

  const handleTabChange = useCallback((tab) => {
    setStepperID(tab);
  }, []);

  const extendStepsWithConfig = useCallback(
    (items) =>
      items.map(withStep1ConfigMapper({ onTabChange: handleTabChange })),
    [handleTabChange]
  );

  return (
    <CorePasswordRecovery
      id={id}
      isHeader={false}
      classNames={{ closeIconClassName: styles.link }}
      customWrapperClassName={styles.wrapperInside}
      showCloseSection={true}
      showSupportSection={true}
      rulesList={passwordRulesList}
      componentsMap={passwordRecoveryStepsMap}
      stepperID={stepperID}
      stepsMapper={extendStepsWithConfig}
    />
  );
};

export default PasswordRecovery;
