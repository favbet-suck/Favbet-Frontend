import { useCallback, useContext, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { DOCUMENT_STATUSES, LogOnTimer, useStatuses } from '@namespace/account';
import { WagerBonuses } from '@namespace/bonuses';
import {
  PageContext,
  useMobileNavMenuSettings,
  useOtherSettings
} from '@namespace/cms';
import { StepperProvider } from '@namespace/common';
import { BottomPopup, ProfileMenuItems } from '@namespace/layout';
import { HTMLSnippet } from '@namespace/snippets';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import {
  useIsLoggedIn,
  useUserInfoLoaded,
  useUserStore
} from '@namespace/user/src/store';
import { UserMenuId } from '../account/UserMenuId';
import HeaderWrapper from '../Header/components/HeaderWrapper';
import Welcome from '../LoginStepper/steps/Welcome';
import Balance from './Balance';
import { ProfileMenuDownloadApp } from './ProfileMenuDownloadApp';
import ProfileMenuFooter from './ProfileMenuFooter';
import ProfileMenuItem from './ProfileMenuItem';
import { ProfileMenuSocialMedia } from './ProfileMenuSocialMedia';

import styles from './index.module.css';

const ProfileMenu = () => {
  const [bottomPopupItems, setBottomPopupItems] = useState([]);
  const { isDefaultRegisteredUser, firstName, middleName, lastName } =
    useUserStore([
      'isDefaultRegisteredUser',
      'firstName',
      'middleName',
      'lastName'
    ]);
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
  const { page: currentPage } = useContext(PageContext) || {};
  const headerColorScheme = currentPage?.pageConfig?.headerColorScheme;
  const isHeaderSecondary = headerColorScheme === 'secondary';

  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true,
    isRepeatedSensitive: true
  });
  const userStatus = documentStatusFormatStatus;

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
          // FYI: We don't get the page-level headerColorSchemeSecondary class inside the popup,
          // so mimic it locally to ensure the secondary logo variant is visible when needed.
          // without this fix logo is not visible on some pages
          <Box
            className={clsx(
              styles.headerWrapper,
              isHeaderSecondary && styles.profileMenuSecondaryHeader
            )}
          >
            <HeaderWrapper />
          </Box>
        )}
        {isLoggedIn ? (
          <Box className={styles.userBlock} direction="column">
            {userStatus === DOCUMENT_STATUSES.VERIFIED &&
              !isDefaultRegisteredUser && (
                <Box bottom="xs">
                  <AText breed="BU" size="m" color="po_txt_color_1">
                    {`${firstName} ${middleName || ''} ${lastName}`}
                  </AText>
                </Box>
              )}
            <UserMenuId />
            <Balance />
            {showBonusWagering && (
              <WagerBonuses
                classNames={{
                  containerClassName: styles.container
                }}
                wagerBonusClassNames={{
                  bonusName: styles.bonusName,
                  wagerPercentage: styles.wagerPercentage,
                  wagerOptions: styles.wagerOptions,
                  wagerDescriptionWrapper: styles.wagerDescriptionWrapper,
                  wagerWrapper: styles.wagerWrapper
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
            <StepperProvider>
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
                  haveAnAccountTitleClassName:
                    styles.haveAnAccountTitleClassName,
                  buttonClassName: styles.buttonClassName,
                  authViaSocialClassName: styles.authViaSocialClassName,
                  loginTypeRadioWrapperClassName:
                    styles.loginTypeRadioWrapperClassName
                }}
                isOpenFromPopup={true}
                forgotPasswordProps={{ actionType: 'color1' }}
              />
            </StepperProvider>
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
