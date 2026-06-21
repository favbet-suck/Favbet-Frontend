import { useContext, useEffect, useRef, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { Close } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  COOKIES_KEYS,
  DeepLinker,
  getCookie,
  setCookie
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGetNativeAppPath } from '@namespace/sports/src/hooks/useGetNativeAppPath';
import { nativeAppActions } from '../../store/actions';
import { useNativeAppStore } from '../../store/store';
import { BUTTON_TYPES, expireMap } from './constants';

import styles from './index.module.css';

interface MobileAppBannerProps {
  slide?: {
    backgroundColor?: string;
    logo?: string;
    firstTextTranslationKey?: string;
    secondTextTranslationKey?: string;
    buttonType?: string;
    buttonTranslationKey?: string;
    buttonLink?: string;
    repeatPeriod?: string;
  };
  classNames?: {
    containerClassName?: string;
    firstTextClassName?: string;
    secondTextClassName?: string;
  };
  buttonConfig?: Record<string, unknown>;
}

type ExpireMapKeys = keyof typeof expireMap;

interface SiteSettingsContext {
  siteConfig?: {
    mobileAppScheme?: string;
  };
}

type SiteSettingsContextType = [SiteSettingsContext];

export const MobileAppBanner: React.FC<MobileAppBannerProps> = ({
  slide = {},
  classNames = {},
  buttonConfig = {}
}) => {
  const { t, language } = useI18n();
  const { isDesktopDevice, isIOS, isMobile } = useDeviceStore();
  const { androidLink, iosLink, visibleMobileBanner } = useNativeAppStore();
  const { SET_VISIBLE_MOBILE_BANNER } = nativeAppActions;
  const [settings] = useContext(SiteSettingsContext) as SiteSettingsContextType;
  const { siteConfig = {} } = settings;
  const { mobileAppScheme = '' } = siteConfig;
  const { mobileAppBannerImg = {}, isShowFSTextForAppDownloading = false } =
    useOtherSettings();
  const locationChangedRef = useRef(false);

  const {
    containerClassName = '',
    firstTextClassName = '',
    secondTextClassName = ''
  } = classNames;

  const {
    backgroundColor,
    logo,
    firstTextTranslationKey,
    secondTextTranslationKey,
    buttonType,
    buttonTranslationKey,
    buttonLink,
    repeatPeriod
  } = slide;

  const [link, setLink] = useState<string>('');
  const [visible, setVisible] = useState<boolean>(true);
  const isMobileAppBannerDisabled = getCookie(
    COOKIES_KEYS.IS_MOBILE_APP_BANNER_DISABLED,
    false
  );
  const nativeAppRoute = useGetNativeAppPath();

  const onInstall = () => window.open(link, '_self');

  const onOpen = () => {
    if (!mobileAppScheme) {
      return;
    }

    locationChangedRef.current = false;

    const linker: {
      destroy: () => void;
      openURL: (url: string) => void;
    } = DeepLinker({
      onIgnored() {
        if (!locationChangedRef.current) {
          locationChangedRef.current = true;
          window.location.href = isIOS ? iosLink : androidLink;
        }
      },
      onFallback() {
        if (!locationChangedRef.current) {
          locationChangedRef.current = true;
          window.location.href = isIOS ? iosLink : androidLink;
        }
      },
      onReturn() {
        console.log('User returned to the page from the native app');
      }
    });
    linker.openURL(`${mobileAppScheme}${nativeAppRoute}`);
  };

  const repeatParam = expireMap[repeatPeriod as ExpireMapKeys] || {};
  const onCloseHandler = () => {
    setCookie(COOKIES_KEYS.IS_MOBILE_APP_BANNER_DISABLED, 'true', repeatParam);
    setVisible(false);
  };

  useEffect(() => {
    let btnLink: string | null = null;
    if (buttonType === BUTTON_TYPES.CUSTOM) {
      btnLink = buttonLink || '';
    } else if (
      buttonType === BUTTON_TYPES.INSTALL ||
      buttonType === BUTTON_TYPES.OPENAPP
    ) {
      btnLink = isIOS ? iosLink : androidLink;
    }
    if (btnLink) {
      setLink(btnLink);
      setVisible(true);
    }
    return () => {
      setVisible(false);
      SET_VISIBLE_MOBILE_BANNER(false);
    };
  }, [buttonType, androidLink, iosLink]);

  useEffect(() => {
    SET_VISIBLE_MOBILE_BANNER(
      Boolean(link) && !isMobileAppBannerDisabled && visible && !isDesktopDevice
    );
  }, [link, isMobileAppBannerDisabled, visible, isDesktopDevice]);

  if (!visibleMobileBanner) {
    return null;
  }

  const ImageBanner = (
    <Box
      direction="row"
      align="center"
      justify="between"
      padding="s m"
      className={`${styles.containerForImg} ${visible ? styles.showNew : ''}`}
      style={{
        background: `url(${
          mobileAppBannerImg?.[isMobile ? 'mobile' : 'tablet'] ?? ''
        })`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center'
      }}
    >
      <Close
        onClose={onCloseHandler}
        className={styles.newCloseBtn}
        data-role="mobile-app-banner-close"
      />
      <span className={styles.textBanner}>
        <img src={`${mobileAppBannerImg?.[language] ?? ''}`} alt="" />
      </span>
      {Boolean(link) && buttonTranslationKey && (
        <Button
          data-role="mobile-app-banner-proceed"
          onClick={buttonType === BUTTON_TYPES.INSTALL ? onInstall : onOpen}
          actionType="color1"
          size="s"
          className={styles.installButtonNew}
        >
          {t(buttonTranslationKey)}
        </Button>
      )}
    </Box>
  );

  const GeneralBanner = (
    <Box direction="column">
      <Box
        direction="row"
        align="center"
        justify="between"
        padding="s m"
        className={`${styles.container} ${containerClassName} ${
          visible ? styles.show : ''
        }`}
        style={{ backgroundColor }}
        data-role="mobile-app-banner"
      >
        <Box align="center">
          <Icon
            data-role="mobile-app-banner-close"
            onClick={onCloseHandler}
            color="txt_color_7"
            size="s"
            name="icons/general/action/close"
          />
          {logo && (
            <Box margin="0 0 0 s" justify="center" align="center">
              <img src={logo} alt="app-banner-logo" />
            </Box>
          )}
          <Box margin="0 0 0 s" direction="column">
            <AText
              data-role="mobile-app-banner-title"
              color="txt_color_1"
              breed="B"
              size="l"
              transform="uppercase"
              className={firstTextClassName}
            >
              {t(firstTextTranslationKey || '')}
            </AText>
            <AText
              data-role="mobile-app-banner-description"
              breed="R"
              size="m"
              color="txt_color_1"
              className={secondTextClassName}
            >
              {t(secondTextTranslationKey || '')}
            </AText>
          </Box>
        </Box>
        {Boolean(link) && (
          <Button
            data-role="mobile-app-banner-proceed"
            onClick={buttonType === BUTTON_TYPES.INSTALL ? onInstall : onOpen}
            actionType="color1"
            size="s"
            className={styles.installButton}
            {...buttonConfig}
          >
            {t(buttonTranslationKey || '')}
          </Button>
        )}
      </Box>

      {isShowFSTextForAppDownloading && (
        <Box className={styles.fsBonus}>
          <Icon name="icons/general/bonuses" size="s" color="txt_color_5" />
          <AText breed="B" color="txt_color_5" size="m">
            {t('header.mobileapps.freespinbonus')}
          </AText>
        </Box>
      )}
    </Box>
  );

  return isEmpty(mobileAppBannerImg) ? GeneralBanner : ImageBanner;
};
