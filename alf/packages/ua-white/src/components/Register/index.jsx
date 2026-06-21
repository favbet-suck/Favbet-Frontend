import { Register as CoreRegister } from '@namespace/auth';
import { registerStepsMap } from './steps/registerStepsMap';

const Register = ({ id }) => (
  <CoreRegister id={id} componentsMap={registerStepsMap} />
);

export default Register;
