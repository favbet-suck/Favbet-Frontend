import { COMPONENTS_TYPES } from '@namespace/cms';
import { CasinoGamesV2 } from '../../libs/games';
import { ChangeBlockedEmail } from '../ChangeBlockedEmail';
import { ChangeBlockedEmailPending } from '../ChangeBlockedEmailPending';
import ChangePassword from '../ChangePassword';
import { ConfirmEmailChange } from '../ConfirmEmailChange';
import Footer from '../Footer';
import { FooterInfo } from '../FooterInfo';
import PreMatchFavoritesButton from '../Live/components/PreMatchFavoritesButton';
import LoginStepper from '../LoginStepper';
import MobilePopupMenu from '../MobilePopupMenu';
import PasswordRecovery from '../PasswordRecovery';
import ProfileData from '../PersonalOffice/ProfileData';
import VerificationSuccessUpload from '../PersonalOffice/ProfileDocuments/components/SuccessUpload';
import Register from '../Register';

const UACOM_COMPONENTS_MAP = {
  FOOTER_INFO: 'footer-info'
};

export const pageComponentsMap = {
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.VERIFICATION_SUCCESS_UPLOAD]: VerificationSuccessUpload,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: ChangePassword,
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.LOGIN_STEPPER]: LoginStepper,
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.CHANGE_BLOCKED_EMAIL]: ChangeBlockedEmail,
  [COMPONENTS_TYPES.CHANGE_BLOCKED_EMAIL_PENDING]: ChangeBlockedEmailPending,
  [COMPONENTS_TYPES.CONFIRM_EMAIL_CHANGE]: ConfirmEmailChange,
  [COMPONENTS_TYPES.PRE_MATCH_FAVORITES_BUTTON]: PreMatchFavoritesButton,
  [COMPONENTS_TYPES.MOBILE_POPUP_MENU]: MobilePopupMenu,

  // Custom components for egypt provider
  [UACOM_COMPONENTS_MAP.FOOTER_INFO]: FooterInfo,
  [COMPONENTS_TYPES.CASINO_GAMES]: CasinoGamesV2
};
