import { useContext, useEffect, useRef, useState } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { getZendeskClassicChatUser } from '../../api/getZendeskChatUser';
import { useZendeskAuthToken } from './hooks/useZendeskAuthToken';

export const useZendesk = (): void => {
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { supportSettings = {} } = settings || {};
  const { zendeskChat = {} } = supportSettings;
  const { key, isClassic } = zendeskChat;
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const isScriptLoading = useRef(false);
  const jwt = useZendeskAuthToken({ condition: isScriptLoaded && !isClassic });
  const isLoggedIn = useIsLoggedIn();

  const messengerType = isClassic ? 'webWidget' : 'messenger';

  const loadZendeskScript = (): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      if (isScriptLoading.current) {
        return;
      }

      if (isScriptLoaded) {
        resolve(true);
        return;
      }

      isScriptLoading.current = true;

      if (isClassic) {
        window.zESettings = {
          webWidget: {
            chat: {
              connectOnPageLoad: false
            },
            ...(isLoggedIn
              ? {
                  authenticate: {
                    chat: {
                      jwtFn(callback: (token?: string) => void) {
                        getZendeskClassicChatUser()
                          .then((classicJwt) => {
                            callback(classicJwt?.data?.jwt);
                          })
                          // eslint-disable-next-line no-console
                          .catch((e) => console.error(e));
                      }
                    }
                  }
                }
              : {})
          }
        };
      }

      const script = document.createElement('script');
      script.id = 'ze-snippet';
      script.src = `https://static.zdassets.com/ekr/snippet.js?key=${key}`;
      document.body.appendChild(script);

      script.addEventListener('load', () => {
        window.zE(messengerType, 'hide');
        window.zE(`${messengerType}:on`, 'close', () => {
          setTimeout(() => window.zE(messengerType, 'hide'), 1);
        });
        setIsScriptLoaded(true);
        isScriptLoading.current = false;
        setTimeout(() => resolve(true), 1);
      });

      script.addEventListener('error', () => {
        isScriptLoading.current = false;
        reject(new Error('Failed to load Zendesk script'));
      });
    });
  };

  window.ShowSupport = async (): Promise<void> => {
    try {
      await loadZendeskScript();
      window.zE(messengerType, 'show');
      window.zE(messengerType, 'open');
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  };

  useEffect(() => {
    if (window.zE && !isLoggedIn) {
      try {
        window.zE(messengerType, isClassic ? 'logout' : 'logoutUser');
      } catch (e) {
        // eslint-disable-next-line no-console
        console.warn(e);
      }
    }
  }, [isLoggedIn, messengerType, isClassic]);

  useEffect(() => {
    if (jwt && window.zE) {
      try {
        window.zE(
          'messenger',
          'loginUser',
          (callback: (token: string) => void) => {
            callback(jwt);
          }
        );
      } catch (e) {
        // eslint-disable-next-line no-console
        console.warn(e);
      }
    }
  }, [jwt]);
};
