import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  logNewRelicAction
} from '@namespace/analytics';
import { useGeneralRoutes, useMobileNavMenuSettings } from '@namespace/cms';
import { TextCopy } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useGetImage } from '@namespace/themes';
import { useLogout } from '@namespace/user';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

const ProfileMenuFooter = ({ onSupportClick }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const isLoggedIn = useIsLoggedIn();
  const { isDesktopDevice } = useDeviceStore();
  const mobileNavigation = useMobileNavMenuSettings();
  const { shareLink = '', mobileUserMenu } = mobileNavigation;
  const { home } = useGeneralRoutes();
  const getImg = useGetImage();
  const supportItem = mobileUserMenu.find(
    ({ bottomPopupItems }) =>
      Array.isArray(bottomPopupItems) && bottomPopupItems.length > 0
  );
  const isSupportButton = !isEmpty(supportItem) && !isLoggedIn;

  const { bottomPopupItems, image, imageDark, title } = supportItem;

  const handleLogOutSuccess = (id) => {
    logNewRelicAction(LOG_ACTIONS.LOGOUT, { userId: id });
    push(home);
  };

  const onCopyClick = () => {
    logAction(LOG_ACTIONS.PROFILE_SHARE_APP_CLICK);
  };

  const onShareLinkClick = () => {
    logAction(LOG_ACTIONS.PROFILE_SHARE_APP_CLICK);

    navigator.share({ url: shareLink, title: t('seo.title.casino') });
  };

  const { logout: handleLogOut } = useLogout(handleLogOutSuccess);

  const buttonsPosition = shareLink || isSupportButton ? 'between' : 'center';
  const isNativeShare = navigator.share && !isDesktopDevice;

  return (
    <Box
      justify={buttonsPosition}
      align="center"
      className={clsx([styles.footerWrapper, !isLoggedIn && styles.guest])}
    >
      {shareLink &&
        (isNativeShare ? (
          <Box onClick={onShareLinkClick} align="center" gap="s">
            <Icon
              size="m"
              name="icons/general/action/share"
              color="btn_quaternary_color_3"
            />
            <AText breed="BU" color="btn_quaternary_color_3">
              {t('web.personalaccountmenu.share')}
            </AText>
          </Box>
        ) : (
          <TextCopy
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
        ))}

      {isLoggedIn && !IS_TELEGRAM && (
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
      )}

      {isSupportButton && (
        <Box align="center" onClick={() => onSupportClick(bottomPopupItems)}>
          <Box right="s">
            <img
              src={getImg(image, imageDark)}
              className={styles.supportUnLoginedButtonImage}
              alt=""
            />
          </Box>
          <AText color="po_accent_color_1" breed="R" size="s">
            {t(title)}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export default ProfileMenuFooter;
