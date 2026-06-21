import { useCallback, useEffect, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { LogOnTimer } from '@namespace/account';
import { WagerBonuses } from '@namespace/bonuses';
import { useMobileNavMenuSettings, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import {
  BottomPopup,
  ProfileMenuHeader,
  ProfileMenuItems
} from '@namespace/layout';
import { HTMLSnippet } from '@namespace/snippets';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import { UserMenuId } from '../account/UserMenuId';
import Welcome from '../LoginStepper/steps/Welcome';
import Balance from './Balance';
import { ProfileMenuDownloadApp } from './ProfileMenuDownloadApp';
import ProfileMenuFooter from './ProfileMenuFooter';
import ProfileMenuItem from './ProfileMenuItem';
import { ProfileMenuSocialMedia } from './ProfileMenuSocialMedia';

import styles from './index.module.css';

const ProfileMenu = () => {
  const { t } = useI18n();
  const [bottomPopupItems, setBottomPopupItems] = useState([]);
  const isLoggedIn = useIsLoggedIn();
  const mobileNavigation = useMobileNavMenuSettings();
  const {
    showSocialMediaIconsInMobileProfile = false,
    showAppIconsInMobileProfile = false,
    isShowSocialMediaForLoggedOutUser = false,
    isShowDownloadAppForLoggedOutUser = true
  } = useOtherSettings();

  const { showLogOnTimer = false, snippetIdForMobileProfileMenu } =
    useOtherSettings();
  const { showBonusWagering = false } = mobileNavigation;
  const { userInfoLoaded } = useUserInfoLoaded();

  const handleShowBottomMenuItems = useCallback((items) => {
    document.body.classList.add('supportPopupOpen');
    setBottomPopupItems(items);
  }, []);

  const handleCloseBottomMenuItems = useCallback(() => {
    document.body.classList.remove('supportPopupOpen');
    setBottomPopupItems([]);
  }, []);

  const actualShowSocialMediaIconsInMobileProfile =
    showSocialMediaIconsInMobileProfile &&
    (isLoggedIn || isShowSocialMediaForLoggedOutUser);

  const actualShowAppIconsInMobileProfile =
    showAppIconsInMobileProfile &&
    (isLoggedIn || isShowDownloadAppForLoggedOutUser);

  const isShowMediaBlock =
    actualShowSocialMediaIconsInMobileProfile ||
    actualShowAppIconsInMobileProfile;

  useEffect(() => {
    return () => {
      document.body.classList.remove('supportPopupOpen');
    };
  }, []);

  return (
    userInfoLoaded && (
      <Box className={styles.profileMenu} direction="column" align="center">
        {!isLoggedIn && snippetIdForMobileProfileMenu && (
          <HTMLSnippet
            snippetId={snippetIdForMobileProfileMenu}
            data-role="mobile-profile-menu-snippet"
          />
        )}
        {!IS_TELEGRAM && (
          <ProfileMenuHeader
            headerConfig={{
              isUserSiteLogo: true,
              CustomUserIdSection: UserMenuId
            }}
          />
        )}
        {isLoggedIn ? (
          <Box className={styles.userBlock} direction="column">
            <Balance />
            {showBonusWagering && (
              <WagerBonuses
                wagerBonusClassNames={{
                  bonusName: styles.bonusName,
                  wagerPercentage: styles.wagerPercentage,
                  wagerOptions: styles.wagerOptions
                }}
                displayMoreIcon="icons/general/up"
                displayLessIcon="icons/general/down"
                iconColor="header_balance_txt"
                iconSize="m"
                wagerBonusProps={{
                  progressBarProgressColor: 'accent_color_2',
                  progressBarContainerColor: 'po_bg_color_5',
                  currencyToSymbol: false
                }}
              />
            )}
          </Box>
        ) : (
          <Box
            align="center"
            direction="column"
            className={styles.guestMenuWrapper}
          >
            <AText
              breed="RU"
              size="m"
              color="po_subheader_txt_color_1"
              align="center"
            >
              {t('web.personalaccountmenu.logIn.title')}
            </AText>
            <Welcome
              showSections={{
                showRememberMeSection: false,
                showForgotPasswordSection: true,
                showRegisterSection: true
              }}
              classNames={{
                formClassName: styles.form,
                inputWrapperClassName: styles.input,
                passwordWrapperClassName: styles.passwordWrapper,
                registerClassName: styles.registerBlock,
                forgotPassClassName: styles.forgotPassword,
                haveAnAccountClassName: styles.haveAnAccount,
                haveAnAccountTitleClassName: styles.haveAnAccountTitleClassName,
                buttonClassName: styles.buttonClassName,
                authViaSocialClassName: styles.authViaSocialClassName,
                loginTypeRadioWrapperClassName:
                  styles.loginTypeRadioWrapperClassName
              }}
              isOpenFromPopup={true}
              forgotPasswordProps={{ actionType: 'color1' }}
            />
          </Box>
        )}
        <ProfileMenuItems
          onClick={handleShowBottomMenuItems}
          className={
            styles[
              isLoggedIn
                ? 'profileMenuItemsContainer'
                : 'logOutProfileMenuItemsContainer'
            ]
          }
          CustomProfileMenuItem={ProfileMenuItem}
        />
        {isShowMediaBlock && (
          <Box className={styles.socialMediaContainer}>
            {actualShowSocialMediaIconsInMobileProfile && (
              <ProfileMenuSocialMedia />
            )}
            {actualShowAppIconsInMobileProfile && <ProfileMenuDownloadApp />}
          </Box>
        )}
        <ProfileMenuFooter onSupportClick={handleShowBottomMenuItems} />
        {bottomPopupItems.length > 0 && (
          <BottomPopup
            bottomPopupItems={bottomPopupItems}
            classNames={styles.bottomPopupOverlay}
            onClosePopup={handleCloseBottomMenuItems}
          />
        )}
        {showLogOnTimer && (
          <Box className={styles.logInOn} justify="center">
            <LogOnTimer />
          </Box>
        )}
      </Box>
    )
  );
};

export default ProfileMenu;
