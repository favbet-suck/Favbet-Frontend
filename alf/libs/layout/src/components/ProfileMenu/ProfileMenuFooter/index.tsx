import { Box, Button, ButtonActionTypes } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  logNewRelicAction
} from '@namespace/analytics';
import { useGeneralRoutes, useMobileNavMenuSettings } from '@namespace/cms';
import { TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useLogout } from '@namespace/user';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

type FooterConfig = {
  logoutButtonCentered?: boolean;
  isNeedIcon?: boolean;
  actionButtonType?: ButtonActionTypes;
};

type ProfileMenuFooterProps = {
  className?: string;
  buttonLogOutClassName?: string;
  footerConfig: FooterConfig;
  hideLogoutButton?: boolean;
};

const ProfileMenuFooter = ({
  className = '',
  buttonLogOutClassName = '',
  footerConfig,
  hideLogoutButton = false
}: ProfileMenuFooterProps) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const isLoggedIn = useIsLoggedIn();
  const mobileNavigation = useMobileNavMenuSettings();
  const { shareLink = '' } = mobileNavigation;
  const { home } = useGeneralRoutes();
  const {
    logoutButtonCentered = false,
    isNeedIcon = true,
    actionButtonType = 'color3'
  } = footerConfig;

  const handleLogOutSuccess = (id: string | number) => {
    logNewRelicAction(LOG_ACTIONS.LOGOUT, { userId: id });
    push(home);
  };

  const onCopyClick = () => {
    logAction(LOG_ACTIONS.PROFILE_SHARE_APP_CLICK);
  };

  const { logout: handleLogOut } = useLogout(handleLogOutSuccess);

  const buttonsPosition = shareLink && isLoggedIn ? 'between' : 'center';
  return (
    <Box
      data-role="profile-menu-footer"
      justify={logoutButtonCentered ? buttonsPosition : 'between'}
      align="center"
      className={`${styles.footerWrapper} ${
        !isLoggedIn ? styles.guest : ''
      } ${className}`}
    >
      {shareLink && (
        <TextCopy
          dataRoles={{
            dataRoleText: 'profile-menu-text-copy-id-text',
            dataRoleIcon: 'profile-menu-text-copy-id-icon'
          }}
          breed="BU"
          size="m"
          color="btn_quaternary_color_3"
          textDisplay={t('web.personalaccountmenu.share')}
          textCopy={shareLink}
          onCopyClick={onCopyClick}
          textNotify="Link"
          iconLeft={true}
          iconLink="icons/general/action/share"
        />
      )}
      {isLoggedIn && !IS_TELEGRAM && !hideLogoutButton && (
        <Button
          intent="quaternary"
          size="s"
          className={buttonLogOutClassName}
          actionType={actionButtonType}
          onClick={handleLogOut}
          {...(isNeedIcon
            ? { iconLeft: <Icon name="icons/user_menu/exit_ic" size="s" /> }
            : {})}
          data-role="profile-menu-logout"
        >
          {t('personalOffice.menu.footer.logOut')}
        </Button>
      )}
    </Box>
  );
};

export default ProfileMenuFooter;
