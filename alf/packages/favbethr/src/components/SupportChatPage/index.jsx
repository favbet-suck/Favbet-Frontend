import { createPortal } from 'react-dom';
import { Chat, useGetChatSocketUrl } from '@namespace/chats';
import { useUserInfoLoaded, useUserStore } from '@namespace/user/src/store';

export const SupportChat = () => {
  const chatSocketUrl = useGetChatSocketUrl();
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const {
    firstName,
    lastName,
    id: userId
  } = useUserStore(['firstName', 'lastName', 'id']);
  const userInfo = isLoggedIn
    ? { name: `${firstName} ${lastName}`, id: userId }
    : null;

  if (!userInfoLoaded) {
    return null;
  }

  return createPortal(
    <Chat socketUrl={chatSocketUrl} userInfo={userInfo} showHeader={false} />,
    document.body
  );
};
