import { FRESH_CHAT, KWIZBOT, LIVE_CHAT, ZENDESK_CHAT } from '../../constants';
import { useFreshChat } from '../../hooks/useFreshChat';
import { useKwizBot } from '../../hooks/useKwizBot';
import { useLiveChat } from '../../hooks/useLiveChat';
import { useSender } from '../../hooks/useSender';
import { useSupport } from '../../hooks/useSupport';
import { useZendesk } from '../../hooks/useZendesk';

window.ShowSupport ??= () => {};

const SenderChat = () => {
  useSender();
  return null;
};

const FreshChat = () => {
  useFreshChat();
  return null;
};

const ZendeskChat = () => {
  useZendesk();
  return null;
};

const KwizBot = () => {
  useKwizBot();
  return null;
};

const LiveChat = () => {
  useLiveChat();
  return null;
};

export const SupportChatPicker = () => {
  const { chatName } = useSupport();

  switch (chatName) {
    case FRESH_CHAT:
      return <FreshChat />;

    case KWIZBOT:
      return <KwizBot />;

    case ZENDESK_CHAT:
      return <ZendeskChat />;

    case LIVE_CHAT:
      return <LiveChat />;

    default:
      return <SenderChat />;
  }
};
