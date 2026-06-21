import { Box } from '@alf/uikit';
import { Loader } from '@namespace/common/src/common/Loader';
import { useUserInfoLoaded } from '../../store';

import styles from './index.module.css';

const PrivateContentLoader = ({ children, classNames = styles.wrapper }) => {
  const { userInfoLoaded, isLoggedIn } = useUserInfoLoaded();

  return userInfoLoaded && isLoggedIn ? (
    children
  ) : (
    <Box align="center" justify="center" className={classNames}>
      <Loader />
    </Box>
  );
};

export default PrivateContentLoader;
