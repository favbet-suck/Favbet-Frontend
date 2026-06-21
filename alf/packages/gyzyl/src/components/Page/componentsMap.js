import { COMPONENTS_TYPES } from '@namespace/cms';
import Footer from '../Footer';
import FooterMenu from '../FooterMenu';
import Language from '../Header/components/Language';
import PasswordRecovery from '../PasswordRecovery';
import ProfileData from '../PersonalOffice/ProfileData';
import Register from '../Register';
import RegisterSuccess from '../RegisterSuccess';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.REGISTER_SUCCESS]: RegisterSuccess,
  [COMPONENTS_TYPES.FOOTER_MENU]: FooterMenu,
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.LANGUAGE]: Language
};
