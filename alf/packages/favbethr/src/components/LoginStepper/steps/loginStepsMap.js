import { LOGIN_STEPS_TYPES } from '@namespace/auth';
import SetupUserName from './SetupUserName';
import SuccessScreen from './SuccessScreen';
import Welcome from './Welcome';

export const loginStepsMap = {
  [LOGIN_STEPS_TYPES.WELCOME]: Welcome,
  [LOGIN_STEPS_TYPES.SETUP_USER_NAME]: SetupUserName,
  [LOGIN_STEPS_TYPES.SUCCESS_SCREEN]: SuccessScreen
};
