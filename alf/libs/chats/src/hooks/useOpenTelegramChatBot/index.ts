import { useCallback } from 'react';
import { useOtherSettings } from '@namespace/cms';

export const useOpenTelegramChatBot = (): {
  openTelegramChatBot: () => void;
} => {
  const { telegramChatBotLink = '' } = useOtherSettings();

  const openTelegramChatBot = useCallback(() => {
    window.open(telegramChatBotLink, '_blank');
  }, [telegramChatBotLink]);

  return { openTelegramChatBot };
};
