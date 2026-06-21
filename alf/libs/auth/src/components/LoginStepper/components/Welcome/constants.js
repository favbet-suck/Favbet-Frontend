import HaveAnAccount from '../../../../common/HaveAnAccount';
import ForgotPassword from './components/ForgotPassword';
import { PhoneInfoMessage } from './components/PhoneInfoMessage';
import RememberMe from './components/RememberMe';

export const LOGIN_DATA_COMPONENTS_TYPE = {
  REMEMBER_ME: 'remember-me-field',
  FORGOT_PASSWORD: 'forgot-password-field',
  REGISTER: 'register-field',
  PHONE_INFO_MESSAGE: 'phone-info-message'
};

export const loginDataComponentsMap = {
  [LOGIN_DATA_COMPONENTS_TYPE.REMEMBER_ME]: RememberMe,
  [LOGIN_DATA_COMPONENTS_TYPE.FORGOT_PASSWORD]: ForgotPassword,
  [LOGIN_DATA_COMPONENTS_TYPE.REGISTER]: HaveAnAccount,
  [LOGIN_DATA_COMPONENTS_TYPE.PHONE_INFO_MESSAGE]: PhoneInfoMessage
};
