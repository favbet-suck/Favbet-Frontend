import { Box } from '@alf/uikit';
import { Logo as CommonLogo } from '@namespace/layout';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { NavigationMenuToggle } from './components/NavigationMenuToggle';

import styles from './index.module.css';

type LogoProps = {
  id: string;
  imgClassName?: string;
  className?: string;
  isProfileMenu?: boolean;
  'data-role': string;
  isAuthInModal?: boolean;
};

export const Logo = (props: LogoProps) => {
  const { isLoggedIn } = useUserInfoLoaded();

  return (
    <Box className={styles.logoWrapper}>
      <NavigationMenuToggle />
      <CommonLogo
        {...props}
        customMobileLogo={isLoggedIn ? '/minio/logos/user_mobile_logo.svg' : ''}
      />
    </Box>
  );
};
