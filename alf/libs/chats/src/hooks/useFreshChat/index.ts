import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext, useSupportParamsSettings } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useDeviceStore } from '@namespace/device';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { updateFreshChatUser } from '../../api/updateFreshChatUserData';
import {
  FreshChatUserDataResponse,
  useFreshChatUserData
} from './useFreshChatUserData';

const DEFAULT_SUPPORTED_LANGUAGES: string[] = [];

const FRESH_CHAT_LOADED_EVENT = 'widget:loaded';
const FRESH_CHAT_USER_CREATED_EVENT = 'user:created';

export const useFreshChat = (): void => {
  const [isChatInitialized, setIsChatInitialized] = useState(false);
  const [isFCSettingsInit, setIsFCSettingsInit] = useState(false);
  const [isFreshChatLoaded, setIsFreshChatLoaded] = useState(false);

  const userId = useUserStore('id');
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { supportSettings = {} } = settings || {};
  const { isDesktopDevice } = useDeviceStore();
  const { supportFreshChat } = supportSettings;
  const otherSettingsSupport = useSupportParamsSettings();
  const { token, host, jsSDKSrc, enableVipGroupParam } = otherSettingsSupport;
  const isScriptLoading = useRef(false);
  const { language } = useI18n();
  const userFreshData = useFreshChatUserData();

  const handleSettingsInit = useCallback(() => {
    setIsFCSettingsInit(true);

    window.fcWidget?.setConfig({
      fullscreen: !isDesktopDevice,
      headerProperty: {
        hideChatButton: true
      }
    });
  }, [isDesktopDevice]);

  const loadFreshChatScript = ({
    token: tokenChat,
    host: hostChat,
    jsSDKSrc: jsSDKSrcChat,
    fullscreen
  }: {
    token: string;
    host: string;
    jsSDKSrc: string;
    fullscreen: boolean;
  }): void => {
    if (isScriptLoading.current) {
      return;
    }

    isScriptLoading.current = true;

    const createFCStyle = () => {
      const style = document.createElement('style');
      style.textContent = `
        #fc_frame {
          min-height: 0 !important;
          min-width: 0 !important;
        }
      `;
      document.head.appendChild(style);
    };

    window.fcSettings = {
      onInit() {
        window.fcWidgetMessengerConfig = {
          host: hostChat,
          token: tokenChat,
          config: {
            fullscreen,
            headerProperty: {
              hideChatButton: true
            }
          }
        };
      }
    };

    const script = document.createElement('script');
    script.src = jsSDKSrcChat;
    script.defer = true;

    script.addEventListener('load', () => {
      isScriptLoading.current = false;
      if (window.fcWidget) {
        window.fcWidget.init({ token: tokenChat, host: hostChat });
        window.fcWidget?.setConfig({
          fullscreen,
          headerProperty: {
            hideChatButton: true
          }
        });

        window.fcWidget.open();
        handleSettingsInit();
      }
    });

    script.addEventListener('error', () => {
      isScriptLoading.current = false;
    });

    createFCStyle();
    document.body.appendChild(script);
  };

  window.ShowSupport = () => {
    logAction(LOG_ACTIONS.SUPPORT);
    if (!window.fcWidget || !window.fcWidget.isInitialized()) {
      loadFreshChatScript({
        token,
        host,
        jsSDKSrc,
        fullscreen: !isDesktopDevice
      });
    } else {
      window.fcWidget.open();
    }
  };

  const { supportedLanguages = DEFAULT_SUPPORTED_LANGUAGES, defaultLanguage } =
    supportFreshChat || {};

  const setChatLanguage = useCallback(
    (value: string) => {
      const currentLanguage = supportedLanguages.includes(value)
        ? value
        : defaultLanguage;

      window.fcWidget?.user.setLocale(currentLanguage);
    },
    [defaultLanguage, supportedLanguages]
  );

  useEffect(() => {
    if (isChatInitialized) {
      setChatLanguage(language);
    }
  }, [setChatLanguage, language, isChatInitialized]);

  const initialize = useCallback(
    (opts: { language: string; userFreshData?: FreshChatUserDataResponse }) => {
      const { fcWidget } = window;

      setIsChatInitialized(true);

      if (opts.userFreshData?.data) {
        const {
          externalId,
          firstName,
          email,
          isVip,
          phoneCode,
          phoneNumber,
          vipStatus
          // restoreId // TODO: apply restoreId
        } = opts.userFreshData.data;

        // window.fcWidgetMessengerConfig.restoreId = restoreId;

        const phone = `+${phoneCode}${phoneNumber}`;

        fcWidget?.setExternalId(externalId);
        fcWidget?.user.setFirstName(firstName);
        fcWidget?.user.setEmail(email);

        const userProperties: FreshChatUserProperties = {
          cf_vip: isVip,
          cf_account_id: userId,
          phone
        };

        if (enableVipGroupParam && vipStatus) {
          userProperties.cf_vip_group = vipStatus;
        }

        fcWidget?.user.setProperties(userProperties);

        window.fcWidget?.setConfig({
          headerProperty: {
            hideChatButton: true
          }
        });
      }
    },
    [enableVipGroupParam, userId]
  );

  useEffect(() => {
    if (userFreshData && isFreshChatLoaded) {
      initialize({ language, userFreshData });
    }
  }, [initialize, language, userFreshData, isFreshChatLoaded]);

  useEffect(() => {
    if (!isFCSettingsInit) {
      return undefined;
    }

    window.fcWidget?.on(FRESH_CHAT_USER_CREATED_EVENT, async (resp) => {
      const status = resp?.status;
      const { restoreId } = resp?.data ?? {};
      const isUserExists = userFreshData?.data?.externalId;
      const isSucceeded = status === 200;

      if (isSucceeded && restoreId && isUserExists) {
        await asyncAttempt(updateFreshChatUser, { restoreId });
      }
    });

    window.fcWidget?.on(FRESH_CHAT_LOADED_EVENT, () => {
      setIsFreshChatLoaded(true);
    });

    return () => {
      window.fcWidget?.off(FRESH_CHAT_LOADED_EVENT);
      window.fcWidget?.off(FRESH_CHAT_USER_CREATED_EVENT);
    };
  }, [isFCSettingsInit, userFreshData]);
};
