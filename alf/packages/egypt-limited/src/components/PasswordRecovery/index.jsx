import { useCallback, useState } from 'react';
import { PasswordRecovery as CorePasswordRecovery } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import { getPasswordRulesList } from '../../constants/forms';
import { passwordRecoveryStepsMap } from './components/passwordRecoveryStepsMap';
import { withStep1ConfigMapper } from './utils/withStep1ConfigMapper';

import styles from './index.module.css';

const PasswordRecovery = ({ id }) => {
  const { minMaxUserPasswordLength } = useOtherSettings();
  const rulesList = getPasswordRulesList(minMaxUserPasswordLength);

  const [stepperID, setStepperID] = useState('phoneSteps');

  const { close: onCloseHandler } = useAuthorizationModal();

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
      className={styles.wrapper}
      customWrapperClassName={styles.wrapperClassName}
      classNames={{
        container: styles.container,
        stepperWrapperClassName: styles.stepperWrapper,
        headerClassName: styles.header,
        formClassName: styles.form,
        wrapperClassName: styles.wrapper,
        registerClassName: styles.register,
        submitButtonClassName: styles.submitButtonClassName,
        inputLabelClassName: styles.label,
        containerClassName: styles.stepsContainer
      }}
      showCloseSection={true}
      showSupportSection={true}
      componentsMap={passwordRecoveryStepsMap}
      onClose={onCloseHandler}
      isPageInPopup={true}
      rulesList={rulesList}
      stepperID={stepperID}
      stepsMapper={extendStepsWithConfig}
    />
  );
};

export default PasswordRecovery;
