import { ComponentType, useCallback, useContext } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import {
  COMPONENTS_TYPES,
  PageComponentsContext,
  useGeneralRoutes,
  useMobileNavMenuSettings,
  useOtherSettings
} from '@namespace/cms';
import { TextCopy } from '@namespace/common';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

type ClassNames = {
  general?: string;
  content?: string;
};

type HeaderConfig = {
  HeaderDepositButton?: ComponentType<Record<string, unknown>>;
  HeaderAccountButton?: ComponentType<Record<string, unknown>>;
  CustomUserIdSection?: ComponentType<Record<string, unknown>>;
  isUserSiteLogo?: boolean;
  isShowHeaderWallet?: boolean;
  textCopyColor?: string;
  textCopyBreed?: string;
  userVIPicon?: string;
  userVIPiconColor?: string;
  showVipIcon?: boolean;
};

type LogoComponent = ComponentType<{
  'data-role'?: string;
  isProfileMenu?: boolean;
}>;

type PageComponents = {
  [key: string]: ComponentType;
};

type ProfileMenuHeaderProps = {
  classNames?: ClassNames;
  headerConfig?: HeaderConfig;
};

const ProfileMenuHeader = ({
  classNames = {},
  headerConfig = {}
}: ProfileMenuHeaderProps) => {
  const { t } = useI18n();
  const pageComponents = useContext<PageComponents>(PageComponentsContext);
  const Logo: LogoComponent =
    pageComponents[COMPONENTS_TYPES.LOGO] ?? (() => null);

  const isLoggedIn = useIsLoggedIn();
  const { id, email, isVipUser } = useUserStore(['id', 'email', 'isVipUser']);
  const {
    HeaderDepositButton,
    HeaderAccountButton,
    CustomUserIdSection,
    isUserSiteLogo,
    isShowHeaderWallet,
    showVipIcon = true,
    textCopyColor,
    textCopyBreed,
    userVIPicon,
    userVIPiconColor
  } = headerConfig;
  const { showHeaderID = true } = useOtherSettings();
  const mobileNavigation = useMobileNavMenuSettings();
  const { showEmail } = mobileNavigation;
  const { profilePage, home } = useGeneralRoutes();
  const { push } = useHistory();
  const { pathname, search } = useLocation();
  const { isNotVerified } = useStatuses();
  const logAmplitude = useLogAmplitude();

  const handleClick = useCallback(() => {
    if (isNotVerified && pathname !== `${profilePage}/`) {
      logAmplitude({
        actionName: LOG_ACTIONS.VERIFICATION_OPEN,
        attributes: { entry_point: 'menu' }
      });
    }
    setSessionStorageValue(
      SESSION_STORAGE_KEYS.PROFILE_MENU_PREV_PATH,
      pathname + search
    );
    return push(profilePage);
  }, [pathname, search, push, profilePage]);

  return (
    <Box
      data-role="profile-menu-header"
      className={clsx(styles.profileMenuHeader, classNames?.general)} // HERE PROPS
      direction="column"
      justify="center"
      flexShrink={0}
    >
      {isLoggedIn ? (
        <Box justify="between" className={classNames?.content}>
          {isUserSiteLogo && (
            <Box data-role="profile-menu-header-logo" flexShrink={0}>
              <Logo data-role="profile-menu-header-logo" isProfileMenu={true} />
            </Box>
          )}
          <Box align="center" flexShrink={0}>
            {isVipUser && showVipIcon && (
              <Box align="center" direction="column" margin="0 s 0 xs">
                <Icon
                  data-role="profile-menu-header-vip"
                  name={userVIPicon || 'icons/user_menu/vip_logo'}
                  color={userVIPiconColor || 'accent_color_3'}
                  size="s"
                />
                <AText
                  data-role="profile-menu-header-vip"
                  breed="B"
                  size="xs"
                  color="accent_color_3"
                >
                  {`${t('web.usermenu.vip.logo.text')}`}
                </AText>
              </Box>
            )}
            <Box direction="column">
              {showEmail && (
                <Box margin="0 0 xs 0">
                  <AText
                    data-role="profile-menu-header-email"
                    breed="B"
                    size="m"
                    color="header_txt_1"
                  >
                    {email}
                  </AText>
                </Box>
              )}
              {CustomUserIdSection ? (
                <CustomUserIdSection />
              ) : (
                <Box className={clsx(showEmail && !isVipUser && styles.id)}>
                  {showHeaderID && (
                    <TextCopy
                      breed={textCopyBreed || (showEmail ? 'R' : 'B')}
                      size={showEmail ? 'l' : 'm'}
                      color={textCopyColor || 'header_txt_1'}
                      textDisplay={`${t('web.personalaccountmenu.userid')} ${id}`}
                      textCopy={id}
                      textNotify="ID"
                      dataRoles={{
                        dataRoleText: 'profile-menu-header-copy-id-text',
                        dataRoleIcon: 'profile-menu-header-copy-id-icon'
                      }}
                    />
                  )}
                </Box>
              )}
            </Box>
          </Box>
          {!isUserSiteLogo && (
            <Box
              data-role="profile-menu-header-my-profile"
              className={styles.profileItem}
              onClick={handleClick}
            >
              <Icon
                className={styles.icon}
                name="icons/user_menu/profile_desktop"
                color="btn_quaternary_color_3"
                size="m"
              />
              <AText color="btn_quaternary_color_3" breed="BU" size="m">
                {`${t('web.personalaccountmenu.myprofile')}`}
              </AText>
            </Box>
          )}
          <Box align="center" gap="xxs">
            {isShowHeaderWallet && HeaderDepositButton && (
              <Box flexShrink={0}>
                <HeaderDepositButton />
              </Box>
            )}
            {HeaderAccountButton && (
              <Box flexShrink={0}>
                <HeaderAccountButton />
              </Box>
            )}
          </Box>
        </Box>
      ) : (
        <Box flexShrink={0}>
          <Box onClick={() => push(home)}>
            <Logo data-role="profile-menu-header-logo" isProfileMenu={true} />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ProfileMenuHeader;
