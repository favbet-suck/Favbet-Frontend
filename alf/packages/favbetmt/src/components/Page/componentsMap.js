import { COMPONENTS_TYPES } from '@namespace/cms';
import ChangePassword from '../ChangePassword';
import LoginStepper from '../LoginStepper';
import PasswordRecovery from '../PasswordRecovery';
import ProfileData from '../PersonalOffice/ProfileData';
import ProfileDocuments from '../PersonalOffice/ProfileDocuments';
import VerificationSuccessUpload from '../PersonalOffice/ProfileDocuments/components/SuccessUpload';
import VerificationFailure from '../PersonalOffice/VerificationFailure';
import RealityCheckPage from '../RealityCheckPage';
import Register from '../Register';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.LOGIN_STEPPER]: LoginStepper,
  [COMPONENTS_TYPES.PROFILE_READONLY_DOCUMENTS]: ProfileDocuments,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: ChangePassword,
  [COMPONENTS_TYPES.VERIFICATION_SUCCESS_UPLOAD]: VerificationSuccessUpload,
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_FAILURE]:
    VerificationFailure,
  [COMPONENTS_TYPES.REALITY_CHECK_PAGE]: RealityCheckPage
};
