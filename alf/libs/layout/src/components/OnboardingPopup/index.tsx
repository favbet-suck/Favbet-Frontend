import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { addUserToSegment } from '@namespace/ab-test';
import { useABTestStore } from '@namespace/ab-test/src/store';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

type PopupItem = {
  segmentId: number;
  segmentIdSeen: number;
  segmentName: string;
  title: string;
  desktopImgName: string;
  mobileImgName: string;
  infoText: string;
  link: string;
  buttonTitle: string;
};

type OnboardingPopups = {
  showToTimestamp: number;
  list: PopupItem[];
  baseImageUrl: string;
};

type OnboardingPopupBareProps = {
  popupToShow: PopupItem;
  baseImageUrl: string;
};

const OnboardingPopupBare = ({
  popupToShow,
  baseImageUrl
}: OnboardingPopupBareProps): ReactNode => {
  const [isDisplayPopup, setIsDisplayPopup] = useState<boolean>(false);
  const { t, f, language } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const { isMobile } = useDeviceStore();
  const { abSegments: userSegments = [], isSegmentsLoaded } = useABTestStore([
    'abSegments',
    'isSegmentsLoaded'
  ]);
  const platform: string = useGetPlatform();
  const userId = useUserStore('id');

  const {
    segmentId,
    segmentIdSeen,
    segmentName,
    title,
    desktopImgName,
    mobileImgName,
    infoText,
    link,
    buttonTitle
  } = popupToShow;

  const currentImageUrl: string = useMemo(() => {
    if (isMobile) {
      return `${baseImageUrl}${language}/${mobileImgName}`;
    }

    return `${baseImageUrl}${language}/${desktopImgName}`;
  }, [baseImageUrl, desktopImgName, isMobile, language, mobileImgName]);

  const isDisplayAfterLogin: boolean = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.IS_DISPLAY_ONBOARDING_POPUP,
    false
  );

  const onClose = (analyticAction: string) => {
    setIsDisplayPopup(false);
    logAction(analyticAction, {
      playerId: userId,
      dateTime: f
        .getDateTime()
        .toFormat(DATE_FORMATS_TYPES.DEPOSIT_HISTORY_DATE_TIME),
      segment: segmentName,
      platform,
      popupName: segmentName
    });
  };

  useEffect(() => {
    (async () => {
      if (
        segmentId &&
        isSegmentsLoaded &&
        isDisplayPopup &&
        userSegments.includes(segmentId)
      ) {
        await addUserToSegment(segmentIdSeen);
        setLocalStorageValue(
          LOCAL_STORAGE_KEYS.IS_DISPLAY_ONBOARDING_POPUP,
          false
        );
        logAction(LOG_ACTIONS.ONBOARDING_POPUP_VIEW, {
          playerId: userId,
          dateTime: f
            .getDateTime()
            .toFormat(DATE_FORMATS_TYPES.DEPOSIT_HISTORY_DATE_TIME),
          segment: segmentName,
          platform,
          popupName: segmentName
        });
      }
    })();
  }, [
    segmentName,
    isSegmentsLoaded,
    userSegments,
    isDisplayPopup,
    segmentId,
    segmentIdSeen
  ]);

  useEffect(() => {
    if (isDisplayAfterLogin && isSegmentsLoaded && !isEmpty(popupToShow)) {
      setIsDisplayPopup(true);
    }
  }, [isDisplayAfterLogin, isSegmentsLoaded, popupToShow]);

  if (!isDisplayPopup) {
    return null;
  }

  return (
    <Box justify="center" className={styles.container}>
      <div className={styles.overlay} />
      <Box direction="column" className={styles.content}>
        <Box className={styles.header} align="center" justify="between">
          <AText breed="B" size="l" color="po_txt_color_2">
            {t('web.onboarding.popup.poc.information')}
          </AText>
          <Icon
            name="icons/general/action/close"
            color="po_txt_color_2"
            size="l"
            className={styles.closeIcon}
            onClick={() => onClose(LOG_ACTIONS.ONBOARDING_POPUP_CLOSE_CLICK)}
          />
        </Box>
        <Box direction="column" className={styles.popupContent}>
          <AText
            breed="B"
            size="xl"
            color="txt_color_3"
            className={styles.title}
          >
            {t(title)}
          </AText>
          <Box className={styles.imageContainer}>
            <img
              src={currentImageUrl}
              alt="onboarding"
              className={styles.image}
            />
          </Box>
          <AText breed="R" size="m" color="txt_color_3" className={styles.info}>
            {t(infoText)}
          </AText>
          <Box className={styles.buttonContainer}>
            <Button
              component={LocalizedLink}
              to={link}
              onClick={() => onClose(LOG_ACTIONS.ONBOARDING_POPUP_BUTTON_CLICK)}
              actionType="color1"
              size="l"
              fullWidth={true}
            >
              {t(buttonTitle)}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export const OnboardingPopup = () => {
  const { onboardingPopups = {} } = useOtherSettings();
  const {
    showToTimestamp,
    list = [],
    baseImageUrl
  }: OnboardingPopups = onboardingPopups;
  const { f } = useI18n();
  const { abSegments: userSegments = [], isSegmentsLoaded } = useABTestStore([
    'abSegments',
    'isSegmentsLoaded'
  ]);

  const filteredPopups: PopupItem[] = list.filter(
    ({ segmentId, segmentIdSeen }: PopupItem) =>
      userSegments.length &&
      !userSegments.includes(segmentIdSeen) &&
      userSegments.includes(segmentId)
  );

  const popupToShow = filteredPopups[0];

  const isOnboardingPopupAvailable: boolean =
    showToTimestamp * 1000 > f.getDateTime().valueOf();

  useEffect(() => {
    if (
      (isSegmentsLoaded && isEmpty(popupToShow)) ||
      !isOnboardingPopupAvailable
    ) {
      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.IS_DISPLAY_ONBOARDING_POPUP,
        false
      );
    }
  }, [isSegmentsLoaded]);

  if (!isOnboardingPopupAvailable || isEmpty(popupToShow)) {
    return null;
  }

  return (
    <OnboardingPopupBare
      popupToShow={popupToShow}
      baseImageUrl={baseImageUrl}
    />
  );
};
