import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useOpenChat } from '@namespace/chats';
import { useOtherSettings, useSiteSettings } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';

export const useFooterConfig = () => {
  const { footer } = useOtherSettings();
  const { siteConfig } = useSiteSettings();

  const { openChat } = useOpenChat();

  const {
    footerPaymentsList,
    footerMenuConfig,
    compactFooterRoutes = []
  } = footer || {};

  const { mail = '', phone = '', iosLink = '', androidLink = '' } = siteConfig;

  const matchCompact = useMatchPath(compactFooterRoutes, {
    catchAll: true,
    isReturnFullMatch: false
  });

  const config = useMemo(() => {
    const { items = [] } = footerMenuConfig?.config;

    const contacts = [
      { type: 'phone', link: `tel:${phone}` },
      { type: 'mail', link: `mailto:${mail}` },
      { type: 'chat', action: openChat }
    ];

    const mobileApps = [
      { type: 'android', link: androidLink },
      { type: 'ios', link: iosLink }
    ];

    return {
      contacts,
      mobileApps,
      navigation: items,
      isCompact: !isEmpty(matchCompact),
      paymentMethods: footerPaymentsList
    };
  }, [
    siteConfig,
    matchCompact,
    footerMenuConfig,
    footerPaymentsList,
    openChat
  ]);

  return config;
};
