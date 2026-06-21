import { useOtherSettings } from '@namespace/cms';
import { EmailRegistration } from './EmailRegistration';
import { PhoneAndEmailRegistration } from './PhoneAndEmailRegistration';

const Single = (props) => {
  const { registration } = useOtherSettings();
  const { isPhoneRegistrationEnabled = true } = registration;

  return isPhoneRegistrationEnabled ? (
    <PhoneAndEmailRegistration {...props} />
  ) : (
    <EmailRegistration {...props} />
  );
};

export default Single;
