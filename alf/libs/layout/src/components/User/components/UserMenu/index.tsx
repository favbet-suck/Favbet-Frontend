import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { isNull } from 'lodash-es';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import {
  LogOnTimer,
  useGetMenuItems,
  UserMenuBalance
} from '@namespace/account';
import IconLinkListRaw from '@namespace/account/src/common/IconLinkList';
import PersonalOfficeMenuItemRaw from '@namespace/account/src/common/PersonalOfficeMenuItem';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { bonusesActions, WagerBonuses } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { TextCopy, useFixScroll } from '@namespace/common';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { DepositButton, QuickDepositButton } from '@namespace/payments-sw';
import { HTMLSnippet } from '@namespace/snippets';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useLogout } from '@namespace/user';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const PersonalOfficeMenuItem = PersonalOfficeMenuItemRaw as unknown as React.FC<
  Record<string, unknown>
>;

const IconLinkList = IconLinkListRaw as unknown as React.FC<
  Record<string, unknown>
>;

export type UserMenuProps = {
  isOpen: boolean;
  showDepositButton?: boolean;
  customDepositPath?: string;
  showQuickDepositButton?: boolean;
  showIcons?: boolean;
  showUsername?: boolean;
  snippetIdPromotionLink?: string;
  showLogOnTimer?: boolean;
  isShowFullNameInUserMenu?: boolean;
  showBalance?: boolean;
  showDropdownIcon?: boolean;
  isTitlePrimary?: boolean;
  isScrollableUserMenu?: boolean;
  logoutRedirectUrl?: string;
  customCopyTextClassName?: string;
  customExpandedClassName?: string;
  showCurrency?: boolean;
  showRightBalanceColumn?: boolean;
};

const handleLogOutSuccess = (id: string) =>
  logAction(LOG_ACTIONS.LOGOUT, { userId: id });

const { FETCH_WAGER_BONUSES } = bonusesActions;

export const UserMenu = ({
  isOpen,
  showDepositButton = false,
  customDepositPath = '',
  showQuickDepositButton = false,
  showIcons = true,
  showUsername = false,
  snippetIdPromotionLink = '',
  showLogOnTimer = false,
  isShowFullNameInUserMenu = true,
  showBalance = true,
  isTitlePrimary = true,
  isScrollableUserMenu = false,
  logoutRedirectUrl = undefined,
  customExpandedClassName = undefined,
  customCopyTextClassName = '',
  showDropdownIcon = true,
  showCurrency = true,
  showRightBalanceColumn = true
}: UserMenuProps) => {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDesktop } = useDeviceStore();

  const {
    userSettings,
    isPreWagerBonusesEnabled = false,
    withSupportMenu = true
  } = useOtherSettings();
  const { isDisplayWagerBonuses = false } = userSettings;

  const {
    id: userId,
    firstName,
    middleName,
    lastName,
    login,
    isVipUser = false,
    isDefaultRegisteredUser
  } = useUserStore([
    'id',
    'firstName',
    'middleName',
    'lastName',
    'login',
    'isVipUser',
    'isDefaultRegisteredUser'
  ]);
  const { bonusBalance } = useActiveWalletFields(['bonusBalance']);

  const [isExpanded, setExpanded] = useState(false);
  const expandMenuItem = () => setExpanded(!isExpanded);
  useEffect(() => {
    if (isDisplayWagerBonuses) {
      FETCH_WAGER_BONUSES({
        isPreWagerBonusesEnabled
      });
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setExpanded(isOpen);
    }
  }, [isOpen, setExpanded]);

  useFixScroll('burger', containerRef, isOpen && !isDesktop);

  const filteredUserMenu = useGetMenuItems(showIcons, withSupportMenu);
  const { items: supportMenu = [] } =
    filteredUserMenu.find(({ items = [] }) => items.length) || {};

  const { logout: handleLogOut } = useLogout(
    handleLogOutSuccess,
    logoutRedirectUrl
  );

  return (
    <Box direction="column">
      {isDesktop && showDropdownIcon && (
        <Box align="center" className={styles.icon}>
          <Icon
            size="xs"
            name="icons/general/nav/dropdown_down"
            color="header_txt_1"
            data-role="header-dropdown-icon"
          />
        </Box>
      )}
      {isOpen && (
        <div>
          <Overlay classNames={{ wrapperClass: styles.overlay }} />
          <Box
            data-role="user-menu-wrapper"
            ref={containerRef}
            className={clsx(styles.general, {
              [styles.scrollable]: isScrollableUserMenu
            })}
            direction="column"
            gap="m"
          >
            <Box
              align="center"
              justify="center"
              direction={isShowFullNameInUserMenu ? 'column' : 'row'}
              gap="xs"
              className={clsx({
                [styles.userBlock]:
                  isDesktop && !(showDepositButton || showQuickDepositButton)
              })}
            >
              {!isDefaultRegisteredUser && isShowFullNameInUserMenu && (
                <AText
                  breed="B"
                  size="m"
                  color="po_txt_color_1"
                  align="center"
                  data-role="user-menu-username"
                >
                  {`${firstName} ${middleName || ''} ${lastName}`}
                </AText>
              )}
              {showUsername ? (
                <Box>
                  {isVipUser ? (
                    <Box
                      align="center"
                      margin="0 xs 0 0"
                      className={styles.vipUserBlock}
                    >
                      <Icon
                        className={styles.vipLogoIcon}
                        size="m"
                        name="icons/user_menu/vip_logo"
                        color="po_accent_color_1"
                      />
                      <AText breed="B" size="m" color="po_accent_color_1">
                        {`${t('web.usermenu.vip.logo.text')}`}
                      </AText>
                      <AText
                        breed="R"
                        size="m"
                        color="po_txt_color_2"
                        className={styles.vipUsername}
                      >
                        {login}
                      </AText>
                    </Box>
                  ) : (
                    <AText breed="R" size="m" color="po_txt_color_1">
                      {login}
                    </AText>
                  )}
                </Box>
              ) : (
                <Box
                  justify="center"
                  className={clsx([
                    isVipUser && styles.vipUserBlock,
                    isVipUser &&
                      !showUsername &&
                      !isShowFullNameInUserMenu &&
                      styles.fullWidth
                  ])}
                >
                  {isVipUser && (
                    <Box align="center" margin="0 xs 0 0">
                      <Icon
                        className={styles.vipLogoIcon}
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
                    iconColor="header_txt_1"
                    textDisplay={`ID ${userId}`}
                    textCopy={userId}
                    textNotify="ID"
                    className={clsx(styles.textCopy, customCopyTextClassName)}
                    dataRoles={{
                      dataRoleText: 'user-menu-text-copy-text',
                      dataRoleIcon: 'user-menu-text-copy-icon'
                    }}
                  />
                </Box>
              )}
              {snippetIdPromotionLink && (
                <HTMLSnippet
                  snippetId={snippetIdPromotionLink}
                  className={styles.promotionLink}
                />
              )}
            </Box>
            {showBalance && !isNull(bonusBalance) && (
              <Box>
                <UserMenuBalance
                  isUserMenu={true}
                  isTitlePrimary={isTitlePrimary}
                  showCurrency={showCurrency}
                  showRightBalanceColumn={showRightBalanceColumn}
                />
              </Box>
            )}
            {(showDepositButton || showQuickDepositButton) && (
              <Box direction="column" align="center">
                {showDepositButton && (
                  <DepositButton
                    actionType="color1"
                    size="l"
                    customDepositPath={customDepositPath}
                    data-role="user-menu-deposit"
                  />
                )}
                {showQuickDepositButton && (
                  <QuickDepositButton
                    actionType="color1"
                    size="l"
                    data-role="user-menu-quick-deposit"
                  />
                )}
              </Box>
            )}
            {isDisplayWagerBonuses && <WagerBonuses />}
            <Box className={styles.items}>
              {filteredUserMenu.map((menuItem) => (
                <Box key={menuItem.title} bottom="xs" className={styles.item}>
                  <PersonalOfficeMenuItem
                    handleExpand={expandMenuItem}
                    isExpanded={!menuItem.link && isExpanded && isDesktop}
                    place="user-menu"
                    classNames={{
                      menuItemClassName:
                        isExpanded && !menuItem.link
                          ? customExpandedClassName || styles.expanded
                          : ''
                    }}
                    intent={
                      isDesktop
                        ? FORM_FACTORS_MAP.DESKTOP
                        : FORM_FACTORS_MAP.MOBILE
                    }
                    {...menuItem}
                  />
                </Box>
              ))}
            </Box>
            {isExpanded && !isDesktop && (
              <IconLinkList
                padding="s 0"
                size={isDesktop ? 'xs' : 'm'}
                items={supportMenu}
              />
            )}
            {!IS_TELEGRAM && (
              <Box justify="center" className={styles.logOutWrapper}>
                <Button
                  intent="quaternary"
                  size="s"
                  actionType="color3"
                  onClick={handleLogOut}
                  iconLeft={<Icon name="icons/user_menu/exit_ic" size="s" />}
                  data-role="user-menu-logout"
                >
                  {t('personalOffice.menu.footer.logOut')}
                </Button>
              </Box>
            )}
            {showLogOnTimer && !isDesktop && <LogOnTimer />}
          </Box>
        </div>
      )}
    </Box>
  );
};
