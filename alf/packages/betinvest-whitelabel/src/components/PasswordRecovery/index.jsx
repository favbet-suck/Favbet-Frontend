import { PasswordRecovery as CorePasswordRecovery } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import { getPasswordRulesList } from '../../constants/forms';
import { passwordRecoveryStepsMap } from './components/passwordRecoveryStepsMap';

import styles from './index.module.css';

const PasswordRecovery = ({ id }) => {
  const { minMaxUserPasswordLength } = useOtherSettings();
  const { close: onCloseHandler } = useAuthorizationModal();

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
        inputLabelClassName: styles.label
      }}
      showCloseSection={true}
      showSupportSection={true}
      componentsMap={passwordRecoveryStepsMap}
      onClose={onCloseHandler}
      isPageInPopup={true}
      rulesList={getPasswordRulesList(minMaxUserPasswordLength)}
    />
  );
};

export default PasswordRecovery;
