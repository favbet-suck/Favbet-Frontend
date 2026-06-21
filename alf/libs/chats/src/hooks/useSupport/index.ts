import { useCallback, useContext } from 'react';
import { SiteSettingsContext, useSupportParamsSettings } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { FRESH_CHAT, SENDER_CHAT, ZENDESK_CHAT } from '../../constants';

export const useSupport = (): {
  logout: () => void;
  chatName: string;
  isSender: boolean;
  isFreshChat: boolean;
  isZendesk: boolean;
} => {
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const siteConfig = settings?.siteConfig;
  const supportChatName = siteConfig?.supportChatName ?? SENDER_CHAT;
  const otherSettingsSupport: { chat?: string } = useSupportParamsSettings();
  const { chat = supportChatName } = otherSettingsSupport;

  const handleFreshChatLogout = useCallback(async () => {
    const isExist = (await window.fcWidget?.user?.isExists())?.data;

    if (isExist) {
      window.fcWidget?.user.clear();
    }

    window.fcWidget?.close();
  }, []);

  const handleLogout = useCallback(() => {
    if (chat === FRESH_CHAT) {
      handleFreshChatLogout();
    }
  }, [handleFreshChatLogout, chat]);

  return {
    logout: handleLogout,
    chatName: chat,
    isSender: chat === SENDER_CHAT,
    isFreshChat: chat === FRESH_CHAT,
    isZendesk: chat === ZENDESK_CHAT
  };
};
