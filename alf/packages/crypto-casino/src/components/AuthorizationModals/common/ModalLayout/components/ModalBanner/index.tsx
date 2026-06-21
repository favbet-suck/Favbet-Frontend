import { useContext } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useDepositBonusConfigByGeo } from '../../../../../../hooks/useDepositBonusConfigByGeo';
import { HeaderClose } from '../../../../../HeaderClose';

import styles from './index.module.css';

const SignUpText = () => {
  const { t } = useI18n();
  const depositBonusConfig = useDepositBonusConfigByGeo();

  return (
    <Box className={styles.signUpTextWrapper}>
      <Box gap="xs">
        <AText className={clsx(styles.signUpFirstRowText, styles.text)}>
          {t('authModals.signUp.text.1')}
        </AText>
        <AText
          className={clsx(
            styles.signUpFirstRowText,
            styles.textGreenHighlight,
            styles.text
          )}
        >
          {t('authModals.signUp.text.2')}
        </AText>
      </Box>
      <Box gap="xs">
        <AText
          className={clsx(
            styles.signUpLastRowText,
            styles.text,
            styles.textGreenHighlight
          )}
        >{`${depositBonusConfig.amount} ${depositBonusConfig.currency}`}</AText>
        <AText className={clsx(styles.signUpLastRowText, styles.text)}>+</AText>
        <AText
          className={clsx(
            styles.signUpLastRowText,
            styles.text,
            styles.textGreenHighlight
          )}
        >
          {t('authModals.signUp.text.3')}
        </AText>
      </Box>
    </Box>
  );
};

const DesktopText = ({
  modalType
}: {
  modalType: 'sign-in' | 'sign-up' | 'password-recovery';
}) => {
  const { t } = useI18n();

  const [settings]: [{ siteConfig?: { siteLogo?: string } }] =
    useContext(SiteSettingsContext);

  const { siteConfig = {} } = settings;
  const { siteLogo = '' } = siteConfig;

  if (modalType === 'sign-in') {
    return (
      <Box className={styles.textWrapper}>
        <AText className={styles.text}>{t('authModals.signIn.text.1')}</AText>
        <AText className={clsx(styles.text, styles.textHighlight)}>
          {t('authModals.signIn.text.2')}
        </AText>
      </Box>
    );
  }

  if (modalType === 'password-recovery') {
    return (
      <Box className={styles.textWrapper}>
        <AText className={styles.text}>
          {t('authModals.passwordRecovery.text.1')}
        </AText>
        <AText className={clsx(styles.text, styles.textHighlight)}>
          {t('authModals.passwordRecovery.text.2')}
        </AText>
      </Box>
    );
  }

  if (modalType === 'sign-up') {
    return (
      <>
        <img src={siteLogo} className={styles.clapsLogo} alt="claps logo" />
        <SignUpText />
      </>
    );
  }

  return null;
};

export const ModalBanner = ({
  modalType,
  customCloseModal
}: {
  modalType: 'sign-in' | 'sign-up' | 'password-recovery';
  customCloseModal?: () => void;
}) => {
  const { isDesktop } = useDeviceStore();
  const { language } = useI18n();

  return (
    <Box className={styles.banner}>
      {isDesktop ? (
        <>
          <DesktopText modalType={modalType} />
          <img
            src={`/minio/claps/Banners/auth-modals/${modalType}/desktop.webp`}
            className={styles.desktopBanner}
            alt="authorization modal banner"
          />
        </>
      ) : (
        <>
          <HeaderClose customCloseModal={customCloseModal} />
          <Box className={styles.mobileBanner}>
            <img
              // TODO: made static text for sign-in and recovery banners
              src={`/minio/claps/Banners/auth-modals/${modalType}/mobile${modalType === 'sign-up' ? '' : `-${language}`}.webp`}
              className={styles.mobileBannerImage}
              alt="authorization modal banner"
            />
            {modalType === 'sign-up' ? <SignUpText /> : null}
          </Box>
        </>
      )}
    </Box>
  );
};
