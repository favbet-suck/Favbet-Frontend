import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { StepperProvider } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { QuickRegistrationForm } from '../../Register/steps/Single/QuickRegistrationForm';
import { useHandleToggleMobileModal } from './useHandleToggleMobileModal';

import styles from './index.module.css';

export type QuickRegistrationModalProps = {
  logo: string;
  areDotsShown?: boolean;
};

type ContentWrapperProps = {
  children: React.ReactNode;
  areSliderDotsShown: boolean;
};

const QuickRegistrationContentDesktopWrapper = ({
  children,
  logo,
  areSliderDotsShown
}: ContentWrapperProps & { logo: string }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.quickRegistrationModalWrapper}>
      <Box
        className={clsx(
          styles.quickRegistrationModal,
          !areSliderDotsShown && styles.quickRegistrationModalTall
        )}
      >
        <Box className={styles.quickRegistrationModalContent}>
          <Box justify="center">
            <Image name={logo} />
          </Box>

          <Box className={styles.quickRegistrationDesktopFormWrapper}>
            <Box className={styles.infoTextContainer}>
              <AText
                breed="BU"
                size="l"
                color="txt_color_4"
                className={clsx(styles.infoText, styles.fontItalic)}
              >
                {t('register.quickRegistration.title')}
              </AText>
              <AText
                breed="RU"
                size="s"
                color="txt_color_3"
                className={styles.infoText}
              >
                {t('register.quickRegistration.description')}
              </AText>
            </Box>
            <StepperProvider>{children}</StepperProvider>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const QuickRegistrationContentMobileWrapper = ({
  children,
  areSliderDotsShown
}: ContentWrapperProps) => {
  const { t } = useI18n();

  const {
    isQuickRegistrationOpened,
    toggleQuickRegistration,
    handleTouchStart,
    handleTouchEnd
  } = useHandleToggleMobileModal();

  return (
    <Box
      className={clsx([
        styles.quickRegistrationModalWrapperMobile,
        !areSliderDotsShown && styles.quickRegistrationModalWrapperMobileTall,
        !isQuickRegistrationOpened &&
          styles.quickRegistrationModalWrapperMobileClosed
      ])}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <Box className={styles.quickRegistrationModalMobile}>
        <Box
          className={styles.rotatedTextMobileWrapper}
          onClick={toggleQuickRegistration}
        >
          <AText
            breed="BU"
            size="s"
            color="txt_color_4"
            className={styles.rotatedTextMobile}
          >
            {t('register.quickRegistration.title')}
          </AText>
        </Box>
        <Box className={styles.quickRegistrationModalContentMobile}>
          <StepperProvider>{children}</StepperProvider>
        </Box>
      </Box>
    </Box>
  );
};

const QuickRegistrationModal = ({
  logo,
  areDotsShown: areSliderDotsShown = false
}: QuickRegistrationModalProps) => {
  const { isDesktop } = useDeviceStore();

  const isLoggedIn = useIsLoggedIn();

  if (isLoggedIn) {
    return null;
  }
  if (isDesktop) {
    return (
      <QuickRegistrationContentDesktopWrapper
        logo={logo}
        areSliderDotsShown={areSliderDotsShown}
      >
        <QuickRegistrationForm defaultCountryCode="UA" />
      </QuickRegistrationContentDesktopWrapper>
    );
  }

  return (
    <QuickRegistrationContentMobileWrapper
      areSliderDotsShown={areSliderDotsShown}
    >
      <QuickRegistrationForm defaultCountryCode="UA" />
    </QuickRegistrationContentMobileWrapper>
  );
};

export const QuickRegistrationModalWrapper = ({
  areDotsShown
}: Pick<QuickRegistrationModalProps, 'areDotsShown'>) => {
  return (
    <QuickRegistrationModal
      logo="general/euroCasinoLogo"
      areDotsShown={areDotsShown}
    />
  );
};
