import { ProfileMenu as CoreProfileMenu } from '@namespace/layout';
import { Welcome } from '../LoginStepper/steps/Welcome';

export const ProfileMenu = ({ id }) => {
  return <CoreProfileMenu WelcomeComponent={Welcome} id={id} />;
};
