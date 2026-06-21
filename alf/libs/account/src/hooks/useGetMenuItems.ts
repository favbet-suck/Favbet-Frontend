import { useCallback, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useOpenChat, useSupport } from '@namespace/chats';
import {
  useOtherSettings,
  useSiteSettings,
  useSupportParamsSettings
} from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { LIMIT_TYPES } from '@namespace/responsible-gambling/src/constants';
import useLimits from '@namespace/responsible-gambling/src/hooks/useLimits';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useUserStore } from '@namespace/user/src/store';
import { MENU_ITEM_BONUSES } from '../constants';

type MenuItem = {
  icon?: string;
  title: string;
  counterName?: string;
  link?: string;
  items?: MenuItem[];
  langLinks?: Record<string, string>;
  onClick?: (e: React.MouseEvent) => void;
  [key: string]: unknown;
};

type PreparedMenuItem = {
  iconName?: string;
  title: string;
  titleOrigin: string;
  count?: number | false;
  link?: string;
  items?: MenuItem[];
};

export const useGetMenuItems = (
  showIcons: boolean,
  withSupportMenu: boolean = false
): PreparedMenuItem[] => {
  const { t, language } = useI18n();
  const counters = useUserStore('counters');
  const { userMenu = [] } = useSiteSettings();
  const { supportMenu = [] } = useSupportParamsSettings();
  const { chatName } = useSupport();
  const { openChat } = useOpenChat(chatName);
  const { isShowSelfExcludedBlock = false } = useOtherSettings();
  const [selfExclusion] = useLimits(LIMIT_TYPES.SELF_EXCLUSION);
  const isSelfExcludedUser = isShowSelfExcludedBlock && !isEmpty(selfExclusion);

  const onChatOpen = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      openChat();
    },
    [openChat]
  );

  return useMemo(() => {
    let support: MenuItem = {
      title: 'support',
      icon: 'icons/user_menu/support'
    };

    const menuItems = [...userMenu];
    const enableSupportMenu = withSupportMenu && supportMenu.length;
    if (
      enableSupportMenu &&
      !menuItems.find(({ title }) => title === support.title)
    ) {
      support = {
        ...support,
        items: supportMenu.map((item: MenuItem) => {
          let el: MenuItem = {
            ...item,
            onClick: (e: React.MouseEvent) => e.stopPropagation()
          };
          if (item.langLinks) {
            el = {
              ...item,
              link: item.langLinks[language] || item.langLinks?.en
            };
          } else if (!item.link) {
            el = {
              ...item,
              onClick: onChatOpen
            };
          }
          return el;
        })
      };
      menuItems.push(support);
    }

    const preparedMenuItems = menuItems
      .map(({ icon, title, counterName, link, items } = {}) => {
        const isHideBonusCounter =
          title === MENU_ITEM_BONUSES && isSelfExcludedUser;

        return {
          iconName: showIcons ? icon : undefined,
          title: t(`header.userPopover.${title}`),
          titleOrigin: title,
          // FYI: if need to show bonuses from BS use counterName: "accountingAndOtherBonusesCount" in siteSettings
          count: !isHideBonusCounter && counters[counterName],
          link,
          items
        };
      })
      .filter(Boolean);

    return IS_TELEGRAM
      ? preparedMenuItems.filter(({ titleOrigin }) => titleOrigin !== 'profile')
      : preparedMenuItems;
  }, [
    userMenu,
    withSupportMenu,
    supportMenu,
    language,
    onChatOpen,
    isSelfExcludedUser,
    showIcons,
    t,
    counters
  ]);
};
