import { useEffect, useRef } from 'react';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { IsTyping } from './IsTyping';
import { Message } from './Message';

import styles from './index.module.css';

type ChatMessage = {
  isIncoming?: boolean;
  text?: string;
  agentName?: string;
  dateTime?: Date | string | number;
  status?: 'ok' | 'pending' | 'error' | string;
  statusText?: string;
  fileName?: string;
  fileSize?: number;
};

type TypingAgent = {
  name?: string;
};

type MessagesProps = {
  messages?: ChatMessage[];
  agentsTyping?: TypingAgent[];
};

export const Messages = ({
  messages = [],
  agentsTyping = []
}: MessagesProps) => {
  const { t } = useI18n();
  const fallbackAgentName = t('support.chat.agent');
  const msgs = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (msgs.current) {
      msgs.current.scrollTo(0, msgs.current.scrollHeight);
    }
  }, [messages]);

  return (
    <Box className={styles.messages} direction="column" padding="s" ref={msgs}>
      {messages.map(
        ({
          isIncoming = false,
          text = '',
          agentName = '',
          dateTime = new Date(),
          status = '',
          statusText = '',
          fileName = '',
          fileSize = 0
        }) => (
          <Message
            key={text + dateTime}
            isIncoming={isIncoming}
            text={text}
            agentName={agentName || fallbackAgentName}
            dateTime={dateTime}
            status={status}
            statusText={statusText}
            fileName={fileName}
            fileSize={fileSize}
          />
        )
      )}
      {agentsTyping.map((agent, index) => (
        <IsTyping
          key={agent.name || index}
          agentName={agent.name || fallbackAgentName}
        />
      ))}
    </Box>
  );
};
