import { useUserInfoLoaded } from '@namespace/user/src/store';

const PrivateContent = ({ children, fallback = null }) => {
  const { userInfoLoaded, isLoggedIn } = useUserInfoLoaded();

  if (userInfoLoaded && !isLoggedIn) {
    return fallback;
  }

  return children;
};

export default PrivateContent;
