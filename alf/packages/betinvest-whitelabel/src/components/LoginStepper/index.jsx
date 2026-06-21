import { LoginStepper as CoreLoginStepper } from '@namespace/auth';
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';
import { loginStepsMap } from './steps/loginStepsMap';

import styles from './index.module.css';

const LoginStepper = ({ id }) => {
  const { close: closeModal } = useAuthorizationModal();
  const isAuthInModal = useIsAuthInModalOpened();

  return (
    <CoreLoginStepper
      classNames={{
        container: styles.container,
        stepperWrapperClassName: styles.stepperWrapper,
        headerClassName: styles.header,
        formClassName: styles.form,
        wrapperClassName: styles.wrapper,
        registerClassName: styles.register,
        inputLabelClassName: styles.label
      }}
      id={id}
      componentsMap={loginStepsMap}
      onClose={isAuthInModal ? closeModal : undefined}
      isPageInPopup={true}
    />
  );
};

export default LoginStepper;
