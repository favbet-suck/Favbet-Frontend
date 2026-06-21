/* eslint-disable no-underscore-dangle */
import { useCallback, useContext, useEffect, useRef } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';

export const useLiveChat = (): void => {
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { supportSettings = {} } = settings || {};
  const { liveChat = {}, isDynamicLoading = false } = supportSettings;
  const { license } = liveChat;
  const isScriptLoaded = useRef(false);
  const isScriptLoading = useRef(false);

  const loadScript = useCallback(() => {
    return new Promise((resolve) => {
      if (isScriptLoading.current) {
        return;
      }

      if (isScriptLoaded.current || window.__lc) {
        resolve(true);
        return;
      }

      isScriptLoading.current = true;

      window.__lc = window.__lc || {};
      window.__lc.license = license;

      /* eslint-disable */
      (function (n: Window, t: Document, c: typeof Array.prototype.slice) {
        function i(n: unknown[]) {
          return e._h ? e._h(...n) : e._q.push(n);
        }
        var e = {
          _q: [] as unknown[][],
          _h: null as ((...args: unknown[]) => unknown) | null,
          _v: '2.0',
          on: function () {
            i(['on', c.call(arguments)]);
          },
          once: function () {
            i(['once', c.call(arguments)]);
          },
          off: function () {
            i(['off', c.call(arguments)]);
          },
          get: function () {
            if (!e._h)
              throw new Error(
                "[LiveChatWidget] You can't use getters before load."
              );
            return i(['get', c.call(arguments)]);
          },
          call: function () {
            i(['call', c.call(arguments)]);
          },
          init: function () {
            var n = t.createElement('script');
            (n.async = !0),
              (n.type = 'text/javascript'),
              (n.src = 'https://cdn.livechatinc.com/tracking.js'),
              t.head.appendChild(n);
          }
        };
        !n.__lc?.asyncInit && e.init(),
          (n.LiveChatWidget = n.LiveChatWidget || e);
      })(window, document, [].slice);
      /* eslint-enable */

      window.LiveChatWidget?.on('ready', () => {
        isScriptLoaded.current = true;
        isScriptLoading.current = false;
        resolve(true);
      });
    });
  }, [license]);

  window.ShowSupport = async () => {
    try {
      await loadScript();
      window.LC_API?.open_chat_window?.();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  };

  useEffect(() => {
    if (!isDynamicLoading) {
      loadScript().then(() => {
        // eslint-disable-next-line no-console
        console.log('LiveChat loaded');
      });
    }
  }, [isDynamicLoading, loadScript]);
};
