import { useEffect } from 'react';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { useKwizBot } from '../../hooks/useKwizBot';

export const KwizBot = () => {
  const {
    handleOpenChat
  }: { handleOpenChat: (isNativeApp?: boolean) => void } = useKwizBot();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    if (userInfoLoaded) {
      handleOpenChat(true);
    }
  }, [userInfoLoaded]);

  return <div id="kwizbot-native-app" />;
};
