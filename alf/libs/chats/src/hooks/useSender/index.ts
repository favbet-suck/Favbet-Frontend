import { useContext, useEffect, useMemo } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useDeviceStore } from '@namespace/device';
import { formatAsUriParameters } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useSenderAuthToken } from './hooks/useSenderAuthToken';
import { loadSender } from './utils/loadSender';

type SupportSender = {
  id?: string;
  url?: string;
  companyId?: string;
  newWindowSrc?: string;
  vipCompanyId?: string;
  supportedLanguages?: string[];
  defaultLanguage?: string;
};

const DEFAULT_SUPPORTED_LANGUAGES: string[] = [];

export const useSender = (): void => {
  const [settings] =
    useContext<[SiteSettings | undefined]>(SiteSettingsContext);
  const { supportSettings = {} } = settings || {};
  const { supportSender }: { supportSender?: SupportSender } = supportSettings;
  const auth = useSenderAuthToken();
  const isVipUser = useUserStore('isVipUser');

  const { isDesktopDevice } = useDeviceStore();
  const { language } = useI18n();

  const {
    id,
    url,
    companyId,
    newWindowSrc,
    vipCompanyId,
    supportedLanguages = DEFAULT_SUPPORTED_LANGUAGES,
    defaultLanguage
  } = supportSender || {};

  const senderLanguage = useMemo(() => {
    if (supportedLanguages.includes(language)) {
      return language;
    }
    if (defaultLanguage) {
      return defaultLanguage;
    }

    return language;
  }, [language, supportedLanguages, defaultLanguage]);

  useEffect(() => {
    if (supportSender && senderLanguage && url && id) {
      window.ShowSupport = (info): boolean => {
        if (isDesktopDevice) {
          if (window.SenderWidget?.isReady()) {
            window.SenderWidget.showWidget();
          } else {
            loadSender({
              src: url,
              id,
              companyId: vipCompanyId && isVipUser ? vipCompanyId : companyId,
              language: senderLanguage,
              auth
            })
              .then(() => {
                const intervalId = setInterval(() => {
                  if (window.SenderWidget?.isReady()) {
                    window.SenderWidget.showWidget();
                    clearInterval(intervalId);
                  }
                }, 200);
              })
              // eslint-disable-next-line no-console
              .catch(console.error);
          }
        }

        logAction(LOG_ACTIONS.SUPPORT, { info });

        if (!isDesktopDevice && newWindowSrc) {
          const params = formatAsUriParameters({
            auth,
            companyId: vipCompanyId && isVipUser ? vipCompanyId : companyId,
            lang: senderLanguage,
            location: global.location.href,
            showButton: true
          });

          global.open(`${newWindowSrc}?${params}`, '_blank');
        }

        return false;
      };
    }
  }, [
    auth,
    companyId,
    id,
    isDesktopDevice,
    isVipUser,
    newWindowSrc,
    senderLanguage,
    supportSender,
    url,
    vipCompanyId
  ]);
};
