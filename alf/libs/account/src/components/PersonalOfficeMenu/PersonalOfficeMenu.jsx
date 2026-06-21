import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOpenChat, useSupport } from '@namespace/chats';
import { useConfig, useOtherSettings } from '@namespace/cms';
import { TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
// eslint-disable-next-line @alf/loop-deps
import { DepositButton, QuickDepositButton } from '@namespace/payments-sw'; // FIXME
import { HTMLSnippet } from '@namespace/snippets';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useLogout } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import PersonalOfficeMenuItem from '../../common/PersonalOfficeMenuItem';
import UserMenuBalance from '../../common/UserMenuBalance';
import { useGetMenuItems } from '../../hooks';

import styles from './index.module.css';

const handleLogOutSuccess = (id) =>
  logAction(LOG_ACTIONS.LOGOUT, { userId: id });

const PersonalOfficeMenu = ({ id }) => {
  const { config } = useConfig(id);

  const {
    showBalance = false,
    showDepositButton = false,
    showQuickDepositButton = false,
    snippetIdPromotionLink = '',
    showSupportLink = false,
    showIcons = true,
    showUsername = false
  } = config;
  const { isShowUserFullName = true } = useOtherSettings();
  const { chatName: supportChatName } = useSupport();

  const { t } = useI18n();
  const {
    id: userId,
    firstName,
    middleName,
    lastName,
    isVipUser = false,
    isDefaultRegisteredUser,
    login
  } = useUserStore([
    'id',
    'firstName',
    'middleName',
    'lastName',
    'isVipUser',
    'isDefaultRegisteredUser',
    'login'
  ]);
  const filteredUserMenu = useGetMenuItems(showIcons);

  const { logout } = useLogout(handleLogOutSuccess);
  const { openChat } = useOpenChat(supportChatName);

  const handleLogOut = () => logout();
  const handleSupport = () => openChat();

  const personalOfficeTitle = (
    <AText
      breed="BU"
      data-role="personal-office-menu-title"
      color="po_txt_color_2"
      size="m"
    >
      {t('personalOffice.menu.title')}
    </AText>
  );
  return (
    <Box
      direction="column"
      data-role="personal-office-menu-wrapper"
      className={styles.general}
    >
      <Box direction="column">
        <Box
          direction="column"
          align="center"
          justify="center"
          className={styles.info}
          data-role="personal-office-menu-personal-info-block"
          gap="xs"
        >
          {!isDefaultRegisteredUser &&
            (isShowUserFullName ? (
              <AText
                data-role="personal-office-menu-full-name"
                breed="R"
                size="m"
                color="po_txt_color_2"
              >
                {`${firstName} ${middleName || ''} ${lastName}`}
              </AText>
            ) : (
              personalOfficeTitle
            ))}
          {isDefaultRegisteredUser && personalOfficeTitle}
          {showUsername ? (
            <Box>
              {isVipUser ? (
                <Box
                  align="center"
                  margin="0 xs 0 0"
                  className={clsx(isVipUser && styles.sectionVip)}
                  data-role="personal-office-menu-section-vip"
                >
                  <Icon
                    className={styles.icon}
                    size="m"
                    name="icons/user_menu/vip_logo"
                    color="po_accent_color_1"
                  />
                  <AText breed="B" size="m" color="po_accent_color_1">
                    {`${t('web.usermenu.vip.logo.text')}`}
                  </AText>
                  <AText
                    data-role="personal-office-menu-user-name"
                    className={styles.vipUsername}
                    breed="R"
                    size="m"
                    color="po_txt_color_2"
                  >
                    {login}
                  </AText>
                </Box>
              ) : (
                <AText
                  data-role="personal-office-menu-user-name"
                  breed="R"
                  size="s"
                  color="po_txt_color_2"
                >
                  {login}
                </AText>
              )}
            </Box>
          ) : (
            <Box
              data-role={isVipUser ? 'personal-office-menu-section-vip' : ''}
              className={clsx(isVipUser && styles.sectionVip)}
            >
              {isVipUser && (
                <Box align="center" margin="0 xs 0 0">
                  <Icon
                    className={styles.icon}
                    size="m"
                    name="icons/user_menu/vip_logo"
                    color="po_accent_color_1"
                  />
                  <AText breed="B" size="m" color="po_accent_color_1">
                    {`${t('web.usermenu.vip.logo.text')}`}
                  </AText>
                </Box>
              )}
              <TextCopy
                breed="R"
                size="m"
                color="po_txt_color_2"
                iconColor="po_txt_color_2"
                textDisplay={`ID ${userId}`}
                textCopy={userId}
                textNotify="ID"
                dataRoles={{
                  dataRoleText: 'personal-office-menu-copyId-value',
                  dataRoleIcon: 'personal-office-menu-copyId-icon'
                }}
              />
            </Box>
          )}
        </Box>
        {(showBalance || showDepositButton || showQuickDepositButton) && (
          <Box
            data-role="personal-office-menu-balance-block"
            direction="column"
            align="center"
            justify="center"
            padding="m"
          >
            {showBalance && <UserMenuBalance />}
            <Box
              top="m"
              onClick={() => logAction(LOG_ACTIONS.DEPOSIT_CLICK_OFFICE)}
            >
              {showDepositButton && (
                <DepositButton
                  actionType="color1"
                  size="l"
                  place="personal-office-menu-balance-block-button"
                  className={styles.depBtn}
                  amplitudeEntryPoint="menu"
                />
              )}
              {showQuickDepositButton && (
                <QuickDepositButton actionType="color1" size="l" />
              )}
              {snippetIdPromotionLink && (
                <HTMLSnippet snippetId={snippetIdPromotionLink} />
              )}
            </Box>
          </Box>
        )}
      </Box>
      <Box margin="s" direction="column">
        {filteredUserMenu.map((menuItem) => (
          <Box key={menuItem.title} bottom="xs">
            <PersonalOfficeMenuItem
              place="personal-office-menu-item"
              {...menuItem}
            />
          </Box>
        ))}
      </Box>
      <Box top="s">
        {!IS_TELEGRAM && (
          <Button
            intent="quaternary"
            size="s"
            actionType="color3"
            onClick={handleLogOut}
            data-role="personal-office-menu-item-logout"
            iconLeft={<Icon name="icons/user_menu/exit_ic" size="s" />}
          >
            {t('personalOffice.menu.footer.logOut')}
          </Button>
        )}
        <Box left="s" />
        {showSupportLink && (
          <Button
            intent="quaternary"
            size="s"
            actionType="color3"
            onClick={handleSupport}
            iconLeft={<Icon name="icons/user_menu/support" size="s" />}
          >
            {t('personalOffice.menu.footer.support')}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default PersonalOfficeMenu;
