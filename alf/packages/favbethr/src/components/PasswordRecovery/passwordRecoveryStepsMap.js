import { PASSWORD_RECOVERY_STEP_TYPES } from '@namespace/auth';
import { CheckChangePasswordLink } from './components/CheckChangePasswordLink';
import { SendChangePasswordLink } from './components/SendChangePasswordLink';
import SetNewPassword from './components/SetNewPassword';

export const passwordRecoveryStepsMap = {
  [PASSWORD_RECOVERY_STEP_TYPES.SET_NEW_PASSWORD_RECOVERY]: SetNewPassword,
  [PASSWORD_RECOVERY_STEP_TYPES.SEND_CHANGE_PASSWORD_LINK]:
    SendChangePasswordLink,
  [PASSWORD_RECOVERY_STEP_TYPES.CHECK_CHANGE_PASSWORD_LINK]:
    CheckChangePasswordLink
};
