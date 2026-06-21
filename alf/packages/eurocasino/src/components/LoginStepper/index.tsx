import { Box } from '@alf/uikit';
import { LoginStepper as CoreLoginStepper } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import EighteenPlusLogoComponent from '../EighteenPlusLogoComponent';
import { loginStepsMap } from './steps/loginStepsMap';

import styles from './index.module.css';

const LoginStepper = ({ id }: { id: string }) => {
  const { isShowEighteenPlusLogoOnLogin = false } = useOtherSettings();

  return (
    <Box className={styles.loginContainer}>
      <CoreLoginStepper
        classNames={{
          headerClassName: styles.header,
          wrapperClassName: styles.wrapperClassName,
          formClassName: styles.formClassName,
          closeIconClassName: styles.closeIconClassName,
          stepperWrapperClassName: styles.stepperContainer,
          container: styles.container
        }}
        id={id}
        componentsMap={loginStepsMap}
        {...(isShowEighteenPlusLogoOnLogin
          ? { overStepperComponent: <EighteenPlusLogoComponent /> }
          : {})}
      />
    </Box>
  );
};

export default LoginStepper;
