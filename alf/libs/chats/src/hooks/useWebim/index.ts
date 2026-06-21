import { useContext, useEffect } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useGetWebimInfo } from '../useGetWebimInfo';
import { loadWebim } from './utils/loadWebim';

export const useWebim = (): void => {
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const supportSettings = settings?.supportSettings;
  const otherSettings = settings?.otherSettings;
  const { supportWebim = {} } = supportSettings || {};
  const webimGuestMode = otherSettings?.webimGuestMode ?? false;
  const {
    accountName = '',
    chatLocations = {},
    vipChatLocations = {}
  } = supportWebim;
  const { language } = useI18n();
  const { webimData } = useGetWebimInfo(webimGuestMode, accountName);
  const isVipUser = useUserStore('isVipUser');

  useEffect(() => {
    if (accountName && language) {
      window.StartWebim = (): boolean => {
        if (window.webim?.api?.chat) {
          window.webim.api.chat.start();
        } else {
          window.webim = {
            accountName: `${accountName}`,
            domain: `${accountName}.webim.ru`,
            location: `${
              isVipUser ? vipChatLocations[language] : chatLocations[language]
            }`
          };
          loadWebim({ accountName }).then(() => {
            const intervalId = setInterval(() => {
              if (window.webim?.api?.chat) {
                window.webim.api.chat.start();
                clearInterval(intervalId);
              }
            }, 1000);
          });
        }

        return false;
      };
    }
  }, [accountName, chatLocations, language, isVipUser, vipChatLocations]);

  useEffect(() => {
    if (webimData && accountName && !webimGuestMode) {
      const script = document.createElement('script');
      const scriptId = 'webimInfo';
      script.id = scriptId;
      script.innerHTML = `webim_visitor = ${JSON.stringify(webimData)};`;
      const staleScript = document.getElementById(scriptId);
      if (staleScript) {
        document.body.replaceChild(script, staleScript);
      } else {
        document.body.append(script);
      }
    }
  }, [webimData, accountName, webimGuestMode]);
};
