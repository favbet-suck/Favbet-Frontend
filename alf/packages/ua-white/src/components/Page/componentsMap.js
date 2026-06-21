import { COMPONENTS_TYPES } from '@namespace/cms';
import { ChangeBlockedEmail } from '../ChangeBlockedEmail';
import { ChangeBlockedEmailPending } from '../ChangeBlockedEmailPending';
import ChangePassword from '../ChangePassword';
import { ConfirmEmailChange } from '../ConfirmEmailChange';
import Footer from '../Footer';
import LoginStepper from '../LoginStepper';
import MandatoryLimit from '../MandatoryLimit';
import PasswordRecovery from '../PasswordRecovery';
import DiiaVerification from '../PersonalOffice/DiiaVerification/DiiaVerification';
import ProfileData from '../PersonalOffice/ProfileData';
import VerificationSuccessUpload from '../PersonalOffice/ProfileDocuments/components/SuccessUpload';
import Register from '../Register';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: ChangePassword,
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.LOGIN_STEPPER]: LoginStepper,
  [COMPONENTS_TYPES.VERIFICATION_SUCCESS_UPLOAD]: VerificationSuccessUpload,
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.MANDATORY_LIMIT]: MandatoryLimit,
  [COMPONENTS_TYPES.DIIA_VERIFICATION]: DiiaVerification,
  [COMPONENTS_TYPES.CHANGE_BLOCKED_EMAIL]: ChangeBlockedEmail,
  [COMPONENTS_TYPES.CHANGE_BLOCKED_EMAIL_PENDING]: ChangeBlockedEmailPending,
  [COMPONENTS_TYPES.CONFIRM_EMAIL_CHANGE]: ConfirmEmailChange
};
