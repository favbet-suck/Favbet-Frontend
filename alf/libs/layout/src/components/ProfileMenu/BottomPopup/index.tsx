import { MouseEvent, useContext } from 'react';
import clsx from 'clsx';
import { isEmpty, keyBy } from 'lodash-es';
import { AText, Box, copyTextToClipboard } from '@alf/uikit';
import { SENDER_CHAT, SupportChat, useOpenChat } from '@namespace/chats';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useGetImage } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import CustomChatButton from './CustomChatButton';

import styles from './index.module.css';

const MAILTO_PREFIX = 'mailto:';

type LangLink = {
  lang: string;
  action?: string;
};

type PopupItem = {
  title: string;
  image?: string;
  imageDark?: string;
  action?: string | null;
  userSegments?: string[];
  langLinks?: LangLink[];
  onClick?: (e: MouseEvent) => void;
  isShowCopyIcon?: boolean;
};

type ClassNames = {
  bottomPopupOverlay?: string;
};

type SiteConfig = {
  supportChatName?: string;
  [key: string]: unknown;
};

type SiteSettings = {
  siteConfig?: SiteConfig;
  [key: string]: unknown;
};

type BottomPopupProps = {
  bottomPopupItems: PopupItem[];
  onClosePopup: () => void;
  classNames?: ClassNames;
};

const BottomPopup = ({
  bottomPopupItems,
  onClosePopup,
  classNames = {}
}: BottomPopupProps) => {
  const { t, language } = useI18n();
  const getImg = useGetImage();
  const [siteSettings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { siteConfig = {} } = siteSettings;
  const { supportChatName = SENDER_CHAT } = siteConfig;
  const { openChat } = useOpenChat(supportChatName);
  const {
    isCopyEmailSupportButtonVisible,
    isAddUserIdToSupportEmailAsSubject = false
  } = useOtherSettings();
  const filteredSegments = useUserSegmentsIncludes();
  const { infoNotification } = useNotifications();

  const userId = useUserStore('id');

  const onChatOpen = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openChat();
  };

  const normalizedPopupItems = bottomPopupItems.map((item: PopupItem) => {
    let el: PopupItem = {
      ...item,
      onClick: (e: MouseEvent) => e.stopPropagation()
    };
    if (!isEmpty(item.langLinks)) {
      const langLinks = keyBy(item.langLinks, 'lang');
      el = {
        ...item,
        action:
          langLinks[language]?.action || langLinks?.en?.action || item?.action
      };
    } else if (item.action === 'openChat') {
      el = {
        ...item,
        action: null,
        onClick: onChatOpen
      };
    } else if (item.action === 'copyEmail') {
      el = {
        ...item,
        isShowCopyIcon: true,
        action: null,
        onClick: async (e: MouseEvent) => {
          e.stopPropagation();
          await copyTextToClipboard(t(item?.title));

          infoNotification(t('uikit.textCopy.notification', ['E-mail']));
        }
      };
    }
    return el;
  });

  return (
    <Box className={styles.bottomPopupWrapper} direction="column">
      <Box
        className={clsx(
          styles.bottomPopupOverlay,
          classNames?.bottomPopupOverlay
        )}
        onClick={onClosePopup}
      />
      <Box className={styles.bottomPopupMenu} direction="column">
        {normalizedPopupItems.map(
          ({
            title,
            image,
            imageDark,
            action,
            userSegments,
            onClick,
            isShowCopyIcon
          }) => {
            const isItemIncludedInSegments = filteredSegments(userSegments);
            const isCustomChat = action === 'openCustomChat';
            const emailAddressItem =
              (action && action.split(MAILTO_PREFIX)[1]) || false;
            const dataRoleTitle = `bottom-popup-item-${title?.split('.')?.pop()}`;

            const emailHref = isAddUserIdToSupportEmailAsSubject
              ? `${action}?subject=User ID: ${userId}`
              : action || '';

            return (
              isItemIncludedInSegments &&
              (isCustomChat ? (
                <SupportChat
                  // @ts-expect-error TODO: error should be gone after chats package will be moved to ts
                  ChatButton={CustomChatButton}
                  title={title}
                  image={image}
                  imageDark={imageDark}
                  key={title}
                  data-role={dataRoleTitle}
                />
              ) : (
                <Box key={title}>
                  <a
                    className={styles.bottomPopupItem}
                    target="_blank"
                    onClick={onClick}
                    href={emailAddressItem ? emailHref : action || ''}
                    rel="noreferrer"
                    key={title}
                    data-role={dataRoleTitle}
                  >
                    <Box align="center">
                      {isShowCopyIcon && (
                        <AText
                          data-role={`${dataRoleTitle}-text`}
                          className={styles.copyText}
                          color="po_txt_color_1"
                          breed="B"
                          size="m"
                        >
                          {t('content.usermenu.support.copyText')}
                        </AText>
                      )}
                      {!isShowCopyIcon && (
                        <img
                          data-role={`${dataRoleTitle}-icon`}
                          src={getImg(image, imageDark)}
                          className={styles.bottomPopupIcon}
                          alt=""
                        />
                      )}
                      <AText
                        data-role={`${dataRoleTitle}-title`}
                        breed="R"
                        size="m"
                        color="po_menutxt_color_1"
                      >
                        {t(title)}
                      </AText>
                      {isShowCopyIcon && (
                        <TextCopy
                          classNames={{ copyTextWrapper: styles.copyTextIcon }}
                          breed="R"
                          size="s"
                          color="po_txt_color_3"
                          textCopy={t(title)}
                          textNotify="E-mail"
                          dataRoles={{
                            dataRoleText: `${dataRoleTitle}-text`,
                            dataRoleIcon: `${dataRoleTitle}-icon`
                          }}
                        />
                      )}
                    </Box>
                  </a>
                  {emailAddressItem && isCopyEmailSupportButtonVisible && (
                    <TextCopy
                      iconSize="l"
                      classNames={{
                        copyTextWrapper: clsx([
                          styles.bottomPopupItem,
                          styles.emailPopupItem
                        ])
                      }}
                      gap="xxs"
                      color="input_txt_placeholder"
                      textCopy={emailAddressItem}
                      textNotify="Email"
                      dataRoles={{
                        dataRoleText: 'bet-text-copy-text',
                        dataRoleIcon: 'bet-text-copy-icon'
                      }}
                    />
                  )}
                </Box>
              ))
            );
          }
        )}
      </Box>
    </Box>
  );
};

export default BottomPopup;
