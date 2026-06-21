import { COMPONENTS_TYPES } from '@namespace/cms';
import ChangePassword from '../ChangePassword';
import HeaderContactInfoWithCustomChat from '../Header/components/HeaderContactInfoWithCustomChat';
import Language from '../Header/components/Language';
import PasswordRecovery from '../PasswordRecovery';
import ProfileData from '../PersonalOffice/ProfileData';
import { VerificationSuccessUpload } from '../PersonalOffice/VerificationSuccessUpload';
import Register from '../Register';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.LANGUAGE]: Language,
  [COMPONENTS_TYPES.HEADER_CONTACT_INFO_WITH_CUSTOM_CHAT]:
    HeaderContactInfoWithCustomChat,
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: ChangePassword,
  [COMPONENTS_TYPES.VERIFICATION_SUCCESS_UPLOAD]: VerificationSuccessUpload
};
