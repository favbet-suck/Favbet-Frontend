import { Register as CoreRegister } from '@namespace/auth';
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';
import { registerStepsMap } from './steps/registerStepsMap';

import styles from './index.module.css';

const Register = ({ id }) => {
  const isAuthInModal = useIsAuthInModalOpened();

  const { close: onCloseHandler } = useAuthorizationModal();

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
