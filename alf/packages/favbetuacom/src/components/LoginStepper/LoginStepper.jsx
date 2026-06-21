import { LoginStepper as CoreLoginStepper } from '@namespace/auth';
import { loginStepsMap } from './steps/loginStepsMap';

const LoginStepper = ({ id }) => (
  <CoreLoginStepper id={id} componentsMap={loginStepsMap} />
);

export default LoginStepper;
