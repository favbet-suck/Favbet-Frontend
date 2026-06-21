import { useCallback } from 'react';
import { matchPath } from 'react-router';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { SupportChat, useOpenChat, useSupport } from '@namespace/chats';
import { useGeneralRoutes } from '@namespace/cms';
import {
  getSessionStorageValue,
  POPUP_TYPES,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useAddSearchParams, useHistory } from '@namespace/router';
import CustomChatButton from '../CustomChatButton';

import styles from './index.module.css';

const Header = ({
  skipTitlePrefix = false,
  title,
  className = '',
  showArrowBack = false,
  isShowSupportChat = false,
  isShowCustomChat = false,
  backLink,
  'data-role': dataRole,
  classNames = {},
  arrow = {},
  isFullMobileHeaderLink = false
}) => {
  const { t } = useI18n();
  const { home, mandatoryLimit, ...routes } = useGeneralRoutes();
  const { push, goBack } = useHistory();
  const { pageTitle = '', headerClassNames } = classNames;
  const { chatName } = useSupport();
  const { openChat } = useOpenChat(chatName);
  const addSearchParams = useAddSearchParams();

  const handleClick = useCallback(() => {
    const backLinkRoute = routes[backLink];

    const prevPathname = getSessionStorageValue(
      SESSION_STORAGE_KEYS.PREV_PATHNAME,
      ''
    );

    const isPrevPageMandatoryLimit = matchPath(
      { path: mandatoryLimit ?? '' },
      prevPathname
    );

    if (isPrevPageMandatoryLimit) {
      return addSearchParams({ popup: POPUP_TYPES.PROFILE_MENU }, null, true);
    }

    if (backLinkRoute) {
      return push(backLinkRoute);
    }

    if (!window.history.state) {
      return push(home);
    }

    return goBack();
  }, [routes, backLink, mandatoryLimit, goBack, addSearchParams, push, home]);

  return (
    <Box
      data-role={dataRole}
      className={clsx(styles.header, className, headerClassNames)}
      align="center"
      {...(isFullMobileHeaderLink && showArrowBack
        ? { onClick: handleClick }
        : {})}
    >
      {showArrowBack && (
        <Box
          data-role="page-header-back-button"
          align="center"
          right="s"
          {...(!isFullMobileHeaderLink && { onClick: handleClick })}
        >
          <Icon
            className={styles.icon}
            name={arrow.name || 'icons/general/nav/back'}
            color="po_header_txt_color_1"
            size={arrow.size || 's'}
          />
        </Box>
      )}
      <AText
        className={clsx(styles.title, pageTitle)}
        color="po_header_txt_color_1"
        breed="RU"
        size="l"
        data-role="account_pageTitle_text"
      >
        {skipTitlePrefix ? t(title) : t(`header.${title}`)}
      </AText>
      {isShowCustomChat && (
        <SupportChat ChatButton={(props) => <CustomChatButton {...props} />} />
      )}
      {isShowSupportChat && (
        <Box
          onClick={openChat}
          align="center"
          className={styles.supportChat}
          gap="s"
          data-role="support-chat"
        >
          <AText data-role="support-chat-btn" size="m" color="po_txt_color_1">
            {t('web.personaloffice.messages.help.btn')}
          </AText>
          <Icon
            data-role="support-chat-icon"
            name="icons/user_menu/footer/chart"
            size="l"
            color="txt_color_7"
            className={styles.chatIcon}
          />
        </Box>
      )}
    </Box>
  );
};

export default Header;
