import { PASSWORD_RECOVERY_STEP_TYPES } from '@namespace/auth';
import CheckChangePasswordLink from './CheckChangePasswordLink';
import RecoveryMessages from './RecoveryMessages';
import SendChangePasswordLink from './SendChangePasswordLink';
import SetNewPasswordRecovery from './SetNewPasswordRecovery';

export const passwordRecoveryStepsMap = {
  [PASSWORD_RECOVERY_STEP_TYPES.ERROR_SCREEN]: RecoveryMessages,
  [PASSWORD_RECOVERY_STEP_TYPES.SUCCESS_SCREEN]: RecoveryMessages,
  [PASSWORD_RECOVERY_STEP_TYPES.SEND_CHANGE_PASSWORD_LINK]:
    SendChangePasswordLink,
  [PASSWORD_RECOVERY_STEP_TYPES.SET_NEW_PASSWORD_RECOVERY]:
    SetNewPasswordRecovery,
  [PASSWORD_RECOVERY_STEP_TYPES.CHECK_CHANGE_PASSWORD_LINK]:
    CheckChangePasswordLink
};
