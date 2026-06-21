import { COMPONENTS_TYPES } from '@namespace/cms';
import Footer from '../Footer';
import { FooterMenu } from '../Footer/components';
import PasswordRecovery from '../PasswordRecovery';
import ProfileData from '../PersonalOffice/ProfileData';
import Register from '../Register';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.FOOTER_MENU]: FooterMenu
};
