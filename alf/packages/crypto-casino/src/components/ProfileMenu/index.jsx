import { useOtherSettings } from '@namespace/cms';
import { ProfileMenu as CoreProfileMenu } from '@namespace/layout';
import Welcome from '../AuthorizationModals/components/LoginModal/components/Welcome';
import DepositButton from '../Header/components/DepositButton';
import User from '../Header/components/User';
import Balance from './Balance';
import ProfileMenuItem from './ProfileMenuItem';

// import { ProfileMenuSocialMedia } from './ProfileMenuSocialMedia';
// import { ProfileMenuDownloadApp } from './ProfileMenuDownloadApp';
import styles from './index.module.css';

export default ({ id }) => {
  const {
    showSocialMediaIconsInMobileProfile = false,
    showAppIconsInMobileProfile = false
  } = useOtherSettings();

  return (
    <CoreProfileMenu
      classNames={{
        profileMenuHeaderWrapper: styles.profileMenuHeaderWrapper,
        profileMenuHeaderContent: styles.profileMenuHeaderContent,
        formClassName: styles.formClassName,
        formContainerClassName: styles.formContainerClassName,
        registerBlock: styles.registerBlock,
        bottomPopupOverlay: styles.bottomPopupOverlay,
        profileMenuItemsContainer: styles.profileMenuItemsContainer,
        twoItemContainerClassName: styles.twoItemContainer,
        profileMenuFooterWrapper: styles.profileMenuFooterWrapper,
        buttonLogOutClassName: styles.buttonLogOutClassName,
        profileMenuUserBlock: styles.profileMenuUserBlock,
        forgotPassword: styles.forgotPassword,
        haveAnAccountTitleClassName: styles.haveAnAccountTitleClassName,
        buttonClassName: styles.buttonClassName,
        inputLabelClassName: styles.label
      }}
      BalanceComponent={Balance}
      CustomProfileMenuItem={ProfileMenuItem}
      WelcomeComponent={Welcome}
      // ProfileMenuSocialMedia={ProfileMenuSocialMedia}
      // ProfileMenuDownloadApp={ProfileMenuDownloadApp}
      wagerBonusesConfig={{
        // @TODO Refactor to keep/styles/config the same file for use here and in PersonalOfficeMenu
        classNames: {
          containerClassName: styles.containerClassName
        },
        progressBarClassNames: {
          bonusName: styles.bonusName,
          wagerPercentage: styles.wagerPercentage,
          wagerOptions: styles.wagerOptions,
          progressBarContainerClassName: styles.progressBarContainerClassName
        },
        wagerBonusClassNames: {
          bonusName: styles.bonusName,
          wagerPercentage: styles.wagerPercentage,
          wagerOptions: styles.wagerOptions,
          wagerDescriptionWrapper: styles.wagerDescriptionWrapper
        },
        wagerBonusProps: {
          progressBarProgressColor: 'accent_color_2',
          progressBarContainerColor: 'po_line_1',
          currencyToSymbol: false,
          formatTitle: true
        },
        isUseCurrencyFromBonus: true
      }}
      headerConfig={{
        HeaderDepositButton: DepositButton,
        HeaderAccountButton: User,
        userVIPicon: 'icons/user_menu/vip',
        userVIPiconColor: 'accent_color_4',
        showVipIcon: false,
        textCopyColor: 'header_balance_txt',
        textCopyBreed: 'R',
        isUserSiteLogo: true,
        isShowHeaderWallet: true
      }}
      footerConfig={{
        logoutButtonCentered: true,
        isNeedIcon: false,
        actionButtonType: 'color1'
      }}
      profileMenuConfig={{
        showFormTitle: false,
        showRememberMeSection: false,
        showDepositButton: false,
        showSocialMediaIconsInMobileProfile,
        showAppIconsInMobileProfile
      }}
      id={id}
      welcomeComponentProps={{
        forgotPasswordProps: { actionType: 'color1' }
      }}
      hideLogoutButton={true}
    />
  );
};
