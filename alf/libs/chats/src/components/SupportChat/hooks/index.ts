import { useEffect, useMemo, useState } from 'react';
import { uniqueId } from 'lodash-es';
import { getLocalStorageValue, setLocalStorageValue } from '@namespace/helpers';
import { HISTORY_LOAD_MESSAGES, TOKEN_LS_KEY_PREFIX } from '../constants';
import { getSignature } from './api';
import { socketInstance } from './socket';
import { SocketMessage } from './SocketClient';

type UserInfo = {
  id?: string | number;
  name?: string;
};

type TypingAgent = {
  id: string | number | undefined;
  name?: string;
};

type ChatMessage = {
  isIncoming: boolean;
  text?: string;
  agentName?: string;
  dateTime: Date | string | number;
  status?: 'ok' | 'pending' | 'error' | string;
  statusText?: string;
  fileName?: string;
  fileSize?: number;
  reqId?: number;
};

type ChatActions = {
  message: (text: string) => void;
  typing: (isTyping: boolean) => void;
  fileMeta: (fileName: string, fileType: string, fileSize: number) => void;
  history: (page: number, size: number) => void;
  ping: () => void;
  file: (binaryData: ArrayBuffer) => void;
  disconnect: () => void;
};

type SocketInstance = ReturnType<typeof socketInstance>;

export const useChat = (
  socketUrl: string,
  userInfo: UserInfo | null,
  pingDelay = 50000
): {
  typing: TypingAgent[];
  messages: ChatMessage[];
  actions: ChatActions | null;
  isLoading: boolean;
} => {
  const lsTokenKey = `${TOKEN_LS_KEY_PREFIX}_${userInfo?.id ?? ''}`;
  const [token, setToken] = useState<string | null>(
    getLocalStorageValue(lsTokenKey, null)
  );
  const [socket, setSocket] = useState<SocketInstance | null>(null);

  const setNewSocket = (newInstance: SocketInstance) => {
    // old socket
    if (socket) {
      const [, , , , oldSocketInstance] = socket as SocketInstance;
      oldSocketInstance?.unsubscribe();
      oldSocketInstance?.close();
    }

    setSocket(newInstance);
  };
  const chatUserInfo = userInfo && JSON.stringify(userInfo);

  useEffect(() => {
    if (userInfo) {
      const { name } = userInfo;
      getSignature().then((sig) => {
        const { userId, email, nonce, signature, createdAt } = sig;
        const instance = socketInstance({
          socketUrl,
          token,
          initMessages: [
            {
              event: 'INFO',
              userId,
              name,
              email,
              nonce,
              signature,
              createdAt
            }
          ]
        });

        setNewSocket(instance);
      });
    } else {
      setNewSocket(socketInstance({ socketUrl, token, initMessages: [] }));
    }
  }, [chatUserInfo, socketUrl, token]);

  const [send, subscribe, , rawSend, currentSocketInstance] = socket || [
    null,
    null,
    null,
    null,
    null
  ];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState<TypingAgent[]>([]);
  const [historyRequested, setHistoryRequested] = useState(false);

  useEffect(() => {
    if (subscribe) {
      subscribe({
        // 3.1
        name: 'INFO',
        types: ['INFO'],
        callback: ({ token: newToken, online }: SocketMessage) => {
          console.log('༼ つ ◕_◕ ༽つ Agents online: ', online ? 'yes' : 'no');
          if (typeof newToken === 'string') {
            setLocalStorageValue(lsTokenKey, newToken);
            setToken(newToken);
          }
        }
      });

      subscribe({
        // 3.2
        name: 'STATUS',
        types: ['STATUS'],
        callback: ({ online }: SocketMessage) => {
          console.log('༼ つ ◕_◕ ༽つ Agents online: ', online ? 'yes' : 'no');
        }
      });

      subscribe({
        // 3.3
        name: 'TYPING',
        types: ['TYPING'],
        callback: ({
          agentId: id,
          agentName: name,
          typing: isTyping
        }: SocketMessage) => {
          const allButCurrentAgent = typing.filter((agent) => agent.id !== id);
          if (isTyping) {
            setTyping([...allButCurrentAgent, { id, name }]);
          } else {
            setTyping(allButCurrentAgent);
          }
        }
      });

      subscribe({
        // 3.4
        name: 'MESSAGE',
        types: ['MESSAGE'],
        callback: ({
          /* messageId, agentId, */ agentName,
          text,
          createdAt
        }: SocketMessage) => {
          setMessages([
            ...messages,
            {
              // messageId,
              // agentId,
              isIncoming: true,
              agentName,
              text,
              dateTime: createdAt ?? new Date(),
              status: 'ok'
            }
          ]);
        }
      });

      subscribe({
        // 3.5
        name: 'MESSAGE_ACK',
        types: ['MESSAGE_ACK'],
        callback: ({ reqId, ...etc }: SocketMessage) => {
          console.log('༼ つ ◕_◕ ༽つ MESSAGE_ACK', reqId, etc);
          const newMessages = [...messages];
          const targetMessage = newMessages.find(
            (msg) => Number(msg.reqId) === Number(reqId)
          );
          if (targetMessage) {
            targetMessage.status = 'ok';
          }
          setMessages(newMessages);
        }
      });

      subscribe({
        // 3.6
        name: 'HISTORY',
        types: ['HISTORY'],
        callback: ({ messages: oldMessages = [] }: SocketMessage) => {
          return setMessages([
            ...oldMessages
              .slice()
              .reverse()
              .map(
                ({
                  author,
                  agentName,
                  text,
                  filename,
                  filesize = 0,
                  createdAt
                }) => ({
                  isIncoming: author !== 'USER',
                  text,
                  agentName,
                  dateTime: createdAt ?? new Date(),
                  status: 'ok',
                  fileName: filename,
                  fileSize: filename ? filesize || 1 : 0
                })
              ),
            ...messages
          ]);
        }
      });

      subscribe({
        // 3.7
        name: 'FILE_ACK',
        types: ['FILE_ACK'],
        callback: ({ filename, success, reqId, ...etc }: SocketMessage) => {
          const newMessages = [...messages];
          console.log('༼ つ ◕_◕ ༽つ FILE_ACK', {
            filename,
            success,
            reqId,
            etc
          });
          const targetMessage = newMessages.find(
            (msg) => msg.reqId === Number(reqId)
          );
          if (targetMessage) {
            targetMessage.status = success ? 'ok' : 'error';
          }
          setMessages(newMessages);
        }
      });
    }
  }, [subscribe, typing, setTyping, messages, setMessages, lsTokenKey]);

  // 'PING' // 3.8
  // no reaction for incoming ping

  const actions = useMemo<ChatActions | null>(() => {
    if (send && rawSend) {
      return {
        // 4.1 Enduser info
        // see `initMessages` above, at the beginning of current hook

        // 4.2 Message
        message: (text: string) => {
          const reqId = Number(uniqueId());
          send({
            event: 'MESSAGE',
            text,
            reqId
          });
          setMessages([
            ...messages,
            {
              isIncoming: false,
              text,
              dateTime: new Date(),
              status: 'pending',
              reqId
            }
          ]);
        },

        // 4.3 Typing
        typing: (isTyping: boolean) =>
          send({
            event: 'TYPING',
            typing: isTyping
          }),

        // 4.4 File upload meta / init
        fileMeta: (fileName: string, fileType: string, fileSize: number) => {
          const reqId = Number(uniqueId());
          send({
            event: 'FILE',
            filename: fileName,
            filetype: fileType,
            size: fileSize,
            reqId
          });
          setMessages((prevMessages) => [
            ...prevMessages,
            {
              isIncoming: false,
              dateTime: new Date(),
              status: 'pending',
              fileName,
              fileSize,
              reqId
            }
          ]);
        },

        // 4.5 History request
        history: (page: number, size: number) =>
          send({
            event: 'HISTORY',
            page,
            size
          }),

        // 4.6 Ping
        ping: () =>
          send({
            event: 'PING',
            timestamp: new Date().getTime()
          }),

        // 6 File upload
        file: (binaryData: ArrayBuffer) => {
          rawSend(binaryData);
        },

        disconnect: () => {
          if (currentSocketInstance) {
            currentSocketInstance.unsubscribe();
            currentSocketInstance.close();
          }
        }
      };
    }
    return null;
  }, [send, rawSend, messages, setMessages, currentSocketInstance]);

  useEffect(() => {
    if (socket && token && !historyRequested && actions) {
      actions.history(1, HISTORY_LOAD_MESSAGES);
      setHistoryRequested(true);
    }
  }, [token, historyRequested, setHistoryRequested, socket, actions]);

  // need to trigger request history again after token change
  useEffect(() => {
    if (token !== null) {
      setHistoryRequested(false);
    }
  }, [token]);

  const [pinger, setPinger] = useState<ReturnType<typeof setInterval> | null>(
    null
  );

  useEffect(() => {
    if (socket) {
      setPinger(
        setInterval(() => {
          if (!socket) {
            if (pinger) {
              clearInterval(pinger);
            }
          }
          actions?.ping();
        }, pingDelay)
      );
    }
  }, [socket]);

  return {
    typing,
    messages,
    actions,
    isLoading: socket === null
  };
};
