import { Register as CoreRegister } from '@namespace/auth';
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';
import { registerStepsMap } from './steps/registerStepsMap';

import styles from './index.module.css';

const Register = ({ id }) => {
  const { close: onCloseHandler } = useAuthorizationModal();
  const isAuthInModal = useIsAuthInModalOpened();

  return (
    <CoreRegister
      classNames={{
        container: styles.container,
        wrapperClassName: styles.wrapper,
        stepperWrapperClassName: styles.stepperWrapper,
        formClassName: styles.form
      }}
      id={id}
      componentsMap={registerStepsMap}
      onClose={isAuthInModal ? onCloseHandler : undefined}
      isPageInPopup={true}
    />
  );
};

export default Register;
