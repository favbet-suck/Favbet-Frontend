import { useCallback } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  FRESH_CHAT,
  KWIZBOT,
  LIVE_CHAT,
  SENDER_CHAT,
  WEBIM_CHAT,
  ZENDESK_CHAT
} from '../../constants';
import { useSupport } from '../useSupport';

const shouldShowSupport = (chat: string) =>
  [SENDER_CHAT, FRESH_CHAT, KWIZBOT, ZENDESK_CHAT, LIVE_CHAT].includes(chat);

export const useOpenChat = (
  supportChatName?: string
): {
  openChat: () => void;
} => {
  const support = useSupport();
  const chatName = supportChatName ?? support.chatName;

  const openChat = useCallback(() => {
    logAction(LOG_ACTIONS.OPEN_CHAT);
    if (shouldShowSupport(chatName)) {
      window.ShowSupport?.();
    } else if (chatName === WEBIM_CHAT) {
      window.StartWebim?.();
    }
  }, [chatName]);

  return { openChat };
};
