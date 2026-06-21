import { Register as CoreRegister } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import EighteenPlusLogoComponent from '../EighteenPlusLogoComponent';
import { registerStepsMap } from './steps/registerStepsMap';

import styles from './steps/Single/index.module.css';

const Register = ({ id }) => {
  const { isShowEighteenPlusLogoOnRegister = false } = useOtherSettings();

  return (
    <CoreRegister
      classNames={{
        wrapperClassName: styles.formWrapper,
        formClassName: styles.formClassName,
        closeIconClassName: styles.closeIconClassName,
        stepperWrapperClassName: styles.stepperContainer,
        container: styles.container
      }}
      id={id}
      componentsMap={registerStepsMap}
      {...(isShowEighteenPlusLogoOnRegister
        ? { overStepperComponent: <EighteenPlusLogoComponent /> }
        : {})}
    />
  );
};

export default Register;
