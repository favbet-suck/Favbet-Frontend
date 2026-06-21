import { useCallback, useContext, useEffect, useState } from 'react';
import { Box } from '@alf/uikit';
import { PageContext } from '@namespace/cms';
import {
  CHAT_ERRORS,
  FILES_MAX_COUNT,
  TYPING_END_TIMEOUT
} from '../../constants';
import { useChat } from '../../hooks';
import { Header } from './Header';
import { Input } from './Input';
import { Messages } from './Messages';

import styles from './index.module.css';

type ChatError = {
  type: string;
};

type ChatProps = {
  toggleChat: () => void;
  socketUrl: string;
  userInfo: { name?: string; id?: string | number } | null;
  showHeader?: boolean;
};

export const Chat = ({
  toggleChat,
  socketUrl,
  userInfo,
  showHeader = true
}: ChatProps) => {
  const [value, setValue] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [userTyping, setUserTyping] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);
  const [error, setError] = useState<ChatError | null>(null);
  const { page } = useContext(PageContext) as {
    page: { pageConfig: { isHeaderVisible: boolean } };
  }; // TODO: remove types once TS will be added to PageContext
  const { pageConfig } = page;
  const { isHeaderVisible = true } = pageConfig;

  const {
    typing: agentsTyping,
    messages,
    actions,
    isLoading
  } = useChat(socketUrl, userInfo);

  const handleMaxCountExceed = () => {
    setError({ type: CHAT_ERRORS.FILE_MAX_COUNT_EXCEEDED });
  };

  const handleSend = useCallback(() => {
    if (!actions) {
      return;
    }
    if (value?.length) {
      actions.message(value);
      setValue('');
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    }
    if (files?.length) {
      for (const file of files) {
        const reader = new FileReader();
        const { name, size, type } = file;

        reader.readAsArrayBuffer(file);
        reader.onload = () => {
          actions.fileMeta(name, type, size);
          if (reader.result instanceof ArrayBuffer) {
            actions.file(reader.result);
          }
        };

        reader.onerror = () => {
          console.log(reader.error);
        };
      }
      setFiles([]);
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    }
    setUserTyping(false);
    if (typingTimeout) {
      clearTimeout(typingTimeout);
    }
  }, [files, value, isLoading]);

  const stopTyping = useCallback(() => {
    setUserTyping(false);
    actions?.typing(false);
    if (typingTimeout) {
      clearTimeout(typingTimeout);
    }
  }, [setUserTyping, actions, typingTimeout, isLoading]);

  const handleKeyDown = useCallback(() => {
    if (!actions) {
      return;
    }
    if (!userTyping) {
      setUserTyping(true);
      actions.typing(true);
      setTypingTimeout(setTimeout(stopTyping, TYPING_END_TIMEOUT));
    } else {
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
      setTypingTimeout(setTimeout(stopTyping, TYPING_END_TIMEOUT));
    }
  }, [
    userTyping,
    setUserTyping,
    actions,
    typingTimeout,
    setTypingTimeout,
    stopTyping,
    isLoading
  ]);

  // useEffect(() => () => actions?.disconnect(), [actions]);

  useEffect(() => {
    if (
      files.length < FILES_MAX_COUNT &&
      error?.type === CHAT_ERRORS.FILE_MAX_COUNT_EXCEEDED
    ) {
      setError(null);
    }
  }, [files, error]);

  return (
    <Box
      className={styles.chat}
      direction="column"
      style={{
        height: isHeaderVisible ? `calc(100% - var(--header-height))` : '100%'
      }}
    >
      {showHeader && (
        <Header
          toggleChat={() => {
            toggleChat();
            actions?.disconnect();
          }}
        />
      )}
      {isLoading ? (
        <div />
      ) : (
        <>
          <Messages messages={messages} agentsTyping={agentsTyping} />
          <Input
            files={files}
            error={error}
            setFiles={setFiles}
            value={value}
            onMaxCountExceed={handleMaxCountExceed}
            setValue={setValue}
            handleSend={handleSend}
            handleKeyDown={handleKeyDown}
          />
        </>
      )}
    </Box>
  );
};
