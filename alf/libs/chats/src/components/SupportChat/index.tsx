import type { ComponentType } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import { Chat } from './components/Chat';
import { ChatButton as Button } from './components/ChatButton';
import { useGetChatSocketUrl } from './hooks/useGetChatSocketUrl';

type ChatButtonProps = {
  className?: string;
  toggleChat: () => void;
};

type SupportChatProps = {
  buttonClassName?: string;
  ChatButton?: ComponentType<ChatButtonProps>;
};

export const SupportChat = ({
  buttonClassName = '',
  ChatButton = Button,
  ...customChatButtonProps
}: SupportChatProps) => {
  const [chatShown, setChatShown] = useState(false);
  const chatSocketUrl = useGetChatSocketUrl();
  const isLoggedIn = useIsLoggedIn();
  const {
    firstName,
    lastName,
    id: userId
  } = useUserStore(['firstName', 'lastName', 'id']);
  const userInfo = isLoggedIn
    ? { name: `${firstName} ${lastName}`, id: userId }
    : null;

  useEffect(() => {
    window.chatShown = false;
  }, []);

  const toggleChat = useCallback(() => {
    window.chatShown = !chatShown;
    setChatShown(!chatShown);
  }, [chatShown, setChatShown]);

  const onToggleChat = useCallback(() => {
    if (!window.chatShown) {
      toggleChat();
    }
  }, [toggleChat]);

  return (
    <>
      {chatShown &&
        createPortal(
          <Chat
            toggleChat={toggleChat}
            socketUrl={chatSocketUrl}
            userInfo={userInfo}
          />,
          document.body
        )}

      <ChatButton
        className={buttonClassName}
        toggleChat={onToggleChat}
        {...customChatButtonProps}
      />
    </>
  );
};
