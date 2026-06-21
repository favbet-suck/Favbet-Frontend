import clsx from 'clsx';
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
import LanguageSelect from '@namespace/layout/src/common/Language/LanguageSelect';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useLogout } from '@namespace/user';
import { useIsLoggedIn } from '@namespace/user/src/store';
import Support from '../../Support';

import styles from './index.module.css';

const ProfileMenuFooter = () => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { isDesktopDevice } = useDeviceStore();
  const mobileNavigation = useMobileNavMenuSettings();
  const { shareLink = '' } = mobileNavigation;
  const { home } = useGeneralRoutes();
  const isSupportVisible = !isLoggedIn;

  const handleLogOutSuccess = (id) => {
    logNewRelicAction(LOG_ACTIONS.LOGOUT, { userId: id });
  };

  const onCopyClick = () => {
    logAction(LOG_ACTIONS.PROFILE_SHARE_APP_CLICK);
  };

  const onShareLinkClick = () => {
    logAction(LOG_ACTIONS.PROFILE_SHARE_APP_CLICK);

    navigator.share({ url: shareLink, title: t('seo.title.casino') });
  };

  const { logout: handleLogOut } = useLogout(handleLogOutSuccess, home);

  const buttonsPosition = shareLink ? 'between' : 'center';
  const isNativeShare = navigator.share && !isDesktopDevice;

  return (
    <Box
      justify={buttonsPosition}
      gap="ms"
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
        <LanguageSelect
          classNames={{
            containerClass: styles.languageContainer,
            triggerContentClass: styles.languageSelect,
            contentClassName: styles.languageSelectContent,
            customSelectContentStyle: styles.languageSelectContentStyle,
            additionSelectOptionStyleActiveClass:
              styles.languageSelectOptionActive,
            additionSelectOptionStyleClass: styles.languageSelectOption,
            flagIconClass: styles.flagIcon
          }}
          id="left-menu-language-select"
          title="web.settings.language"
          selectSize="s"
          arrowSize="s"
          iconDropDownName="icons/general/action/down"
        />
      )}

      {isLoggedIn && !IS_TELEGRAM && (
        <Button
          intent="quaternary"
          size="xl"
          customIconSize="l"
          actionType="color3"
          onClick={handleLogOut}
          iconLeft={
            <Icon
              name="icons/user_menu/exit_ic"
              size="s"
              className={styles.logoutIcon}
            />
          }
          data-role="user-menu-logout"
          className={styles.logoutButton}
        >
          {t('personalOffice.menu.footer.logOut')}
        </Button>
      )}

      {isSupportVisible && <Support className={styles.supportWrapper} />}
    </Box>
  );
};

export default ProfileMenuFooter;
