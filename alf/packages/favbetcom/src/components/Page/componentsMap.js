import { COMPONENTS_TYPES } from '@namespace/cms';
import ChangePassword from '../ChangePassword';
import Footer from '../Footer';
import PasswordRecovery from '../PasswordRecovery';
import ProfileData from '../PersonalOffice/ProfileData';
import {
  VerificationFailure,
  VerificationSuccess
} from '../PersonalOffice/ProfileDocuments';
import ProfileDocuments from '../PersonalOffice/ProfileDocuments/ProfileDocuments';
import Register from '../Register';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.PROFILE_READONLY_DOCUMENTS]: ProfileDocuments,
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_SUCCESS]:
    VerificationSuccess,
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_FAILURE]:
    VerificationFailure,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: ChangePassword,
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.FOOTER]: Footer
};
