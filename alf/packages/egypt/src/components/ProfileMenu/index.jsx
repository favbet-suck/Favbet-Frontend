import { useRef } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useFixScroll, useReferenceState } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { ProfileMenu as CoreProfileMenu } from '@namespace/layout';
import DepositButton from '../Header/components/DepositButton';
import { Welcome } from '../LoginStepper/steps/Welcome';
import Balance from './Balance';
import ProfileMenuItem from './ProfileMenuItem';

import styles from './index.module.css';

export const ProfileMenu = ({ id }) => {
  const ref = useRef(null);

  const { isPWA } = useDeviceStore();

  const {
    showSocialMediaIconsInMobileProfile = false,
    showAppIconsInMobileProfile = false
  } = useOtherSettings();

  useReferenceState();

  useFixScroll('ProfileMenu', ref, isPWA);

  return (
    <CoreProfileMenu
      id={id}
      ref={ref}
      classNames={{
        profileMenuHeaderWrapper: styles.profileMenuHeaderWrapper,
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
      wagerBonusesConfig={{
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
          progressBarContainerColor: 'po_bg_color_1',
          currencyToSymbol: false
        }
      }}
      headerConfig={{
        HeaderDepositButton: DepositButton,
        userVIPicon: 'icons/user_menu/vip',
        userVIPiconColor: 'accent_color_4',
        textCopyColor: 'header_balance_txt',
        textCopyBreed: 'R',
        isUserSiteLogo: true,
        isShowHeaderWallet: true
      }}
      profileMenuConfig={{
        showFormTitle: false,
        showRememberMeSection: false,
        showDepositButton: false,
        showSocialMediaIconsInMobileProfile,
        showAppIconsInMobileProfile
      }}
      welcomeComponentProps={{
        forgotPasswordProps: { actionType: 'color1' }
      }}
    />
  );
};
