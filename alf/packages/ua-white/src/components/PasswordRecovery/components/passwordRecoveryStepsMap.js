import { PASSWORD_RECOVERY_STEP_TYPES } from '@namespace/auth';
import { Step2 } from './RecoveryByPhone/Step2';
import { Step3 } from './RecoveryByPhone/Step3';
import { CheckChangePasswordLink } from './CheckChangePasswordLink';
import { ErrorScreen } from './ErrorScreen';
import { SendChangePasswordMultiWays } from './SendChangePasswordMultiWays';

export const passwordRecoveryStepsMap = {
  [PASSWORD_RECOVERY_STEP_TYPES.SEND_CHANGE_PASSWORD_LINK]:
    SendChangePasswordMultiWays,
  [PASSWORD_RECOVERY_STEP_TYPES.SEND_CHANGE_PASSWORD_PHONE]:
    SendChangePasswordMultiWays,
  [PASSWORD_RECOVERY_STEP_TYPES.CHECK_PHONE_CODE]: Step2,
  [PASSWORD_RECOVERY_STEP_TYPES.PHONE_SET_PASSWORD]: Step3,
  [PASSWORD_RECOVERY_STEP_TYPES.ERROR_SCREEN]: ErrorScreen,
  [PASSWORD_RECOVERY_STEP_TYPES.CHECK_CHANGE_PASSWORD_LINK]:
    CheckChangePasswordLink
};
