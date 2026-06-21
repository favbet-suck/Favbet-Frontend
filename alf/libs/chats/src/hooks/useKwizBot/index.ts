import { useCallback, useEffect, useRef } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { kwizBot } from '../../utils/kwizBot';
import { kwizInjector } from './utils/script-injector';

type SupportParams = {
  script?: string;
  botId?: string;
  v2Value?: boolean;
  colors?: Record<string, string>;
  alwaysLTR?: boolean;
  isRoundedTitleImage?: boolean;
  titleImageUrl?: string;
  botAvatarImageUrl?: string;
  recognizeUserMeta?: boolean;
  chatLanguage?: string;
  allowedVipClientGroups?: string[];
  showSubtitle?: boolean;
  hidePoweredBy?: boolean;
};

export const useKwizBot = (): {
  handleOpenChat: (isNativeApp?: boolean) => Promise<void>;
} => {
  const isInitCalled = useRef(false);

  const { t, language: userLanguage } = useI18n();
  const userData = useUserStore((state) => ({
    id: state.id,
    firstName: state.firstName,
    lastName: state.lastName,
    email: state.email,
    phoneNumber: state.phoneNumber,
    isVipUser: state.isVipUser,
    vipStatus: state.vipStatus,
    accountStatuses: state.accountStatuses
  }));

  const { supportParams }: { supportParams?: SupportParams } =
    useOtherSettings();
  const {
    script,
    botId,
    v2Value,
    colors,
    alwaysLTR,
    isRoundedTitleImage,
    titleImageUrl,
    botAvatarImageUrl,
    recognizeUserMeta,
    chatLanguage,
    allowedVipClientGroups = [],
    showSubtitle = true,
    hidePoweredBy = false
  } = supportParams ?? {};

  const title = t('support.kwizbot.title');
  const subtitle = showSubtitle ? t('support.kwizbot.subtitle') : '';

  const language = chatLanguage || userLanguage;

  const handleOpenChat = useCallback(
    async (isNativeApp = false): Promise<void> => {
      if (!isInitCalled.current) {
        isInitCalled.current = true;

        await kwizInjector({
          title,
          subtitle,
          user: userData,
          script,
          botId,
          v2Value,
          colors,
          alwaysLTR,
          isRoundedTitleImage,
          titleImageUrl,
          botAvatarImageUrl,
          recognizeUserMeta,
          language,
          isNativeApp,
          allowedVipClientGroups,
          hidePoweredBy
        });
      }

      kwizBot().openChat();

      logAction(LOG_ACTIONS.SUPPORT);
    },
    [
      title,
      subtitle,
      userData,
      script,
      botId,
      v2Value,
      colors,
      alwaysLTR,
      isRoundedTitleImage,
      titleImageUrl,
      botAvatarImageUrl,
      recognizeUserMeta,
      language,
      allowedVipClientGroups,
      hidePoweredBy
    ]
  );

  useEffect(() => {
    window.ShowSupport = async (): Promise<void> => {
      await handleOpenChat();
    };
  }, [handleOpenChat]);

  return {
    handleOpenChat
  };
};
