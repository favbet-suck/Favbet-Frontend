import {
  ComponentType,
  ForwardedRef,
  forwardRef,
  useCallback,
  useEffect,
  useState
} from 'react';
import clsx from 'clsx';
import { AText, Box, ButtonActionTypes } from '@alf/uikit';
import { LogOnTimer } from '@namespace/account';
import { Welcome } from '@namespace/auth';
import { WagerBonuses } from '@namespace/bonuses';
import { useMobileNavMenuSettings, useOtherSettings } from '@namespace/cms';
import { StepperProvider } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { DepositButton } from '@namespace/payments-sw';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import {
  BottomPopupItem,
  ProfileMenuItemProps
} from '../../common/ProfileMenuItem/types';
import Balance from './Balance';
import BottomPopup from './BottomPopup';
import ProfileMenuFooter from './ProfileMenuFooter';
import ProfileMenuHeader from './ProfileMenuHeader';
import ProfileMenuItems from './ProfileMenuItems';

import styles from './index.module.css';

type ClassNames = {
  formClassName?: string;
  formContainerClassName?: string;
  registerBlock?: string;
  bottomPopupOverlay?: string;
  profileMenuItemsContainer?: string;
  twoItemContainerClassName?: string;
  profileMenuFooterWrapper?: string;
  buttonLogOutClassName?: string;
  profileMenuHeaderWrapper?: string;
  profileMenuHeaderContent?: string;
  profileMenuUserBlock?: string;
  forgotPassword?: string;
  haveAnAccount?: string;
  buttonClassName?: string;
  haveAnAccountTitleClassName?: string;
  inputLabelClassName?: string;
};

type WagerBonusesConfig = {
  [key: string]: unknown;
};

type FooterConfig = {
  logoutButtonCentered?: boolean;
  isNeedIcon?: boolean;
  actionButtonType?: ButtonActionTypes;
  [key: string]: unknown;
};

type HeaderConfig = {
  HeaderDepositButton?: ComponentType<Record<string, unknown>>;
  HeaderAccountButton?: ComponentType<Record<string, unknown>>;
  isUserSiteLogo?: boolean;
  isShowHeaderWallet?: boolean;
  textCopyColor?: string;
  textCopyBreed?: string;
  userVIPicon?: string;
  userVIPiconColor?: string;
  [key: string]: unknown;
};

type ProfileMenuConfig = {
  showFormTitle?: boolean;
  showRememberMeSection?: boolean;
  showDepositButton?: boolean;
  showSocialMediaIconsInMobileProfile?: boolean;
  showAppIconsInMobileProfile?: boolean;
  [key: string]: unknown;
};

type WelcomeComponentProps = {
  [key: string]: unknown;
};

type ProfileMenuProps = {
  classNames?: ClassNames;
  BalanceComponent?: ComponentType;
  ProfileMenuSocialMedia?: ComponentType;
  ProfileMenuDownloadApp?: ComponentType;
  CustomProfileMenuItem?: ComponentType<ProfileMenuItemProps>;
  WelcomeComponent?: ComponentType<WelcomeComponentProps>;
  wagerBonusesConfig?: WagerBonusesConfig;
  footerConfig?: FooterConfig;
  headerConfig?: HeaderConfig;
  profileMenuConfig?: ProfileMenuConfig;
  welcomeComponentProps?: WelcomeComponentProps;
  hideLogoutButton?: boolean;
};

const ProfileMenu = forwardRef(
  (
    {
      classNames = {},
      BalanceComponent,
      ProfileMenuSocialMedia,
      ProfileMenuDownloadApp,
      CustomProfileMenuItem,
      WelcomeComponent,
      wagerBonusesConfig = {},
      footerConfig = {},
      headerConfig,
      profileMenuConfig = {},
      welcomeComponentProps,
      hideLogoutButton
    }: ProfileMenuProps,
    ref: ForwardedRef<HTMLElement>
  ) => {
    const { t } = useI18n();
    const [bottomPopupItems, setBottomPopupItems] = useState<BottomPopupItem[]>(
      []
    );
    const isLoggedIn = useIsLoggedIn();
    const mobileNavigation = useMobileNavMenuSettings();
    const { showLogOnTimer = false } = useOtherSettings();
    const { showBonusWagering = false } = mobileNavigation;
    const {
      showFormTitle = false,
      showRememberMeSection = true,
      showDepositButton = true,
      showSocialMediaIconsInMobileProfile = false,
      showAppIconsInMobileProfile = false
    } = profileMenuConfig;
    const {
      formClassName,
      formContainerClassName,
      registerBlock,
      bottomPopupOverlay,
      profileMenuItemsContainer,
      twoItemContainerClassName,
      profileMenuFooterWrapper,
      buttonLogOutClassName,
      profileMenuHeaderWrapper,
      profileMenuHeaderContent,
      profileMenuUserBlock,
      forgotPassword,
      haveAnAccount,
      buttonClassName,
      haveAnAccountTitleClassName,
      inputLabelClassName
    } = classNames;
    const { userInfoLoaded } = useUserInfoLoaded();

    const handleShowBottomMenuItems = useCallback(
      (items: BottomPopupItem[]) => {
        document.body.classList.add('supportPopupOpen');
        setBottomPopupItems(items);
      },
      []
    );
    console.log({ wagerBonusesConfig });
    const handleCloseBottomMenuItems = useCallback(() => {
      document.body.classList.remove('supportPopupOpen');
      setBottomPopupItems([]);
    }, []);

    const isShowMediaBlock =
      showSocialMediaIconsInMobileProfile || showAppIconsInMobileProfile;

    useEffect(() => {
      return () => {
        document.body.classList.remove('supportPopupOpen');
      };
    }, []);

    const LoginComponent: ComponentType<WelcomeComponentProps> =
      WelcomeComponent || Welcome;

    if (!userInfoLoaded) {
      return null;
    }

    return (
      <Box
        ref={ref}
        data-role="profile-menu-wrapper"
        className={styles.profileMenu}
        direction="column"
        align="center"
      >
        {!IS_TELEGRAM && (
          <ProfileMenuHeader
            classNames={{
              general: profileMenuHeaderWrapper,
              content: profileMenuHeaderContent
            }}
            headerConfig={headerConfig}
          />
        )}
        {isLoggedIn ? (
          <Box
            className={clsx(styles.userBlock, profileMenuUserBlock)}
            direction="column"
          >
            {(BalanceComponent && <BalanceComponent />) || <Balance />}
            {showBonusWagering && <WagerBonuses {...wagerBonusesConfig} />}
            {showDepositButton && (
              <DepositButton
                className={styles.depositButton}
                actionType="color1"
                size="l"
                data-role="profile-menu-deposit"
                amplitudeEntryPoint="menu"
              />
            )}
          </Box>
        ) : (
          <Box
            align="center"
            direction="column"
            data-role="profile-menu-login-section"
            className={clsx(styles.guestMenuWrapper, formContainerClassName)}
          >
            {showFormTitle && (
              <AText
                breed="RU"
                size="m"
                color="po_subheader_txt_color_1"
                align="center"
              >
                {t('web.personalaccountmenu.logIn.title')}
              </AText>
            )}
            <StepperProvider>
              <LoginComponent
                showSections={{
                  showRememberMeSection,
                  showForgotPasswordSection: true,
                  showRegisterSection: true
                }}
                classNames={{
                  formClassName: clsx(styles.form, formClassName),
                  inputLabelClassName: clsx(styles.label, inputLabelClassName),
                  inputWrapperClassName: styles.input,
                  registerClassName: clsx(styles.registerBlock, registerBlock),
                  forgotPassClassName: clsx(
                    styles.forgotPassword,
                    forgotPassword
                  ),
                  haveAnAccountClassName: clsx(
                    styles.haveAnAccount,
                    haveAnAccount
                  ),
                  haveAnAccountTitleClassName,
                  buttonClassName
                }}
                isOpenFromPopup={true}
                {...welcomeComponentProps}
              />
            </StepperProvider>
          </Box>
        )}
        <ProfileMenuItems
          onClick={handleShowBottomMenuItems}
          className={profileMenuItemsContainer}
          twoItemContainerClassName={twoItemContainerClassName}
          CustomProfileMenuItem={CustomProfileMenuItem}
        />
        {isShowMediaBlock && isLoggedIn && (
          <Box className={styles.socialMediaContainer}>
            {ProfileMenuSocialMedia && showSocialMediaIconsInMobileProfile && (
              <ProfileMenuSocialMedia />
            )}
            {ProfileMenuDownloadApp && showAppIconsInMobileProfile && (
              <ProfileMenuDownloadApp />
            )}
          </Box>
        )}
        <ProfileMenuFooter
          className={profileMenuFooterWrapper}
          buttonLogOutClassName={buttonLogOutClassName}
          footerConfig={footerConfig}
          hideLogoutButton={hideLogoutButton}
        />
        {bottomPopupItems.length > 0 && (
          <BottomPopup
            bottomPopupItems={bottomPopupItems}
            classNames={{ bottomPopupOverlay }}
            onClosePopup={handleCloseBottomMenuItems}
          />
        )}
        {showLogOnTimer && isLoggedIn && (
          <Box className={styles.logInOn} justify="center">
            <LogOnTimer />
          </Box>
        )}
      </Box>
    );
  }
);

export default ProfileMenu;
