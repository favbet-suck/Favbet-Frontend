import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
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
    <Box className={styles.passwordRecoveryContainer}>
      <CorePasswordRecovery
        id={id}
        isHeader={false}
        className={styles.wrapper}
        classNames={{
          wrapperClassName: styles.formWrapper,
          headerClassName: styles.stepsClassNames,
          closeIconClassName: styles.closeIconClassName,
          stepperWrapperClassName: styles.stepperContainer,
          stepLineClassName: styles.stepLineClassName,
          stepsWrapperClassName: styles.stepsWrapperClassName,
          submitButtonClassName: styles.submitButtonClassName,
          stepWrapper: styles.stepWrapper,
          container: styles.container
        }}
        isShowHeaderBeforeStepLine={true}
        showCloseSection={true}
        showSupportSection={true}
        rulesList={passwordRulesList}
        componentsMap={passwordRecoveryStepsMap}
        stepperID={stepperID}
        stepsMapper={extendStepsWithConfig}
      />
    </Box>
  );
};

export default PasswordRecovery;
