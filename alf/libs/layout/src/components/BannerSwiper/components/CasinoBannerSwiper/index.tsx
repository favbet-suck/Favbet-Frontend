import { type ReactElement, useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import {
  AText,
  Box,
  DOTS_TYPE,
  ModalDialog,
  POSITION_TYPES,
  Slide,
  SwiperCarousel
} from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import { CachedImage } from '@namespace/lite-mode';
import { HTMLSnippet } from '@namespace/snippets';
import { propsMerge, useGetImage, useGetThemeConfig } from '@namespace/themes';
import { useFilteredBannerSlides } from '../../../../hooks/useFilteredBannerSlides';
import { useImageHeightPercentage } from '../../hooks/useImageHeightPercentage';

import styles from './index.module.css';

type Props = {
  config: Record<string, unknown>;
  bannerType: string;
  swiperOptions?: Record<string, unknown>;
  classNames?: {
    sliderImage?: string;
    sliderContainer?: string;
    sliderWrapper?: string;
    slider?: string;
  };
};

type BannerSlide = ReturnType<typeof useFilteredBannerSlides>[number];
type SlideProps = React.ComponentProps<typeof Slide>;

type ModalInfoMessage = {
  url: string;
  message: string;
};

export const CasinoBannerSwiper = ({
  config,
  bannerType,
  swiperOptions = {},
  classNames = {}
}: Props): ReactElement | null => {
  const [modalInfoMessage, setModalInfoMessage] =
    useState<ModalInfoMessage | null>(null);

  const { home = '' } = useGeneralRoutes();
  const bannerConfig = useGetThemeConfig('Banner');

  const merged = propsMerge(config, bannerConfig) as {
    slides?: BannerSlide[];
    showOnlyFirstSlide?: boolean;
    rotationInterval?: number;
    pauseRotationOnFocus?: boolean;
    navigation?: { arrows?: boolean; dots?: boolean };
  } & Record<string, unknown>;

  const slides = merged.slides ?? [];
  const showOnlyFirstSlide = merged.showOnlyFirstSlide ?? false;

  const sliderOptions = {
    rotationInterval: merged.rotationInterval,
    pauseRotationOnFocus: merged.pauseRotationOnFocus,
    navigation: merged.navigation
  };

  const { externalUrlConfirmMessages = [] } = useOtherSettings();

  const { t, language } = useI18n();
  const { pathname } = useLocation();

  const {
    sliderImage = '',
    sliderContainer = '',
    sliderWrapper = '',
    slider = ''
  } = classNames;

  const filteredSlides = useFilteredBannerSlides({
    slides,
    showOnlyFirstSlide
  });

  const getExternalUrlMessage = useCallback(
    (url: string): string | null => {
      if (!externalUrlConfirmMessages.length) {
        return null;
      }

      for (const item of externalUrlConfirmMessages) {
        if (url.includes(item.url)) {
          return item.messageKey;
        }
      }
      return null;
    },
    [externalUrlConfirmMessages]
  );

  const getImgUrl = useGetImage();
  const logAmplitude = useLogAmplitude();

  const clickOnSlide: SlideProps['handleClickOnMove'] = useCallback(
    (event) => {
      const index = typeof event.index === 'number' ? event.index : 0;
      const { slideId } = event;
      const { slideName } = event;

      const url =
        (event.currentTarget instanceof HTMLAnchorElement &&
          event.currentTarget.href) ||
        '';

      logAction(LOG_ACTIONS.BANNER_CLICK, {
        index: index + 1,
        promotionId: slideId,
        promotionName: slideName,
        locationId: pathname
      });

      logAmplitude({
        actionName: LOG_ACTIONS.BANNER_OPEN,
        attributes: {
          entry_point: 'banner',
          position: index + 1,
          banner_name: slideName ?? ''
        },
        isMatchPath: true
      });

      const externalMessage = url ? getExternalUrlMessage(url) : null;

      if (!externalMessage) {
        return;
      }

      event.preventDefault();
      setModalInfoMessage({ url, message: externalMessage });
    },
    [getExternalUrlMessage, logAmplitude, pathname]
  );

  const hideDots =
    typeof swiperOptions.hideDots === 'boolean'
      ? swiperOptions.hideDots
      : false;

  const restSwiperOptions = Object.fromEntries(
    Object.entries(swiperOptions).filter(([key]) => key !== 'hideDots')
  ) as Record<string, unknown>;

  const options: Record<string, unknown> = {
    autoPlay: sliderOptions.rotationInterval
      ? {
          delay: sliderOptions.rotationInterval * 1000,
          pauseOnMouseEnter: Boolean(sliderOptions.pauseRotationOnFocus)
        }
      : false,
    navigation: {
      arrows: Boolean(sliderOptions.navigation?.arrows),
      dots:
        hideDots || !sliderOptions.navigation?.dots
          ? false
          : {
              type: DOTS_TYPE.SMALL,
              position: POSITION_TYPES.INSIDE,
              dotsContainerClassName: styles.sliderDots
            }
    },
    arrow: {
      name: 'icons/general/nav/back',
      leftClass: clsx(
        styles.controllerItem,
        styles.controllerArrow,
        styles.arrowPrevious
      ),
      rightClass: clsx(
        styles.controllerItem,
        styles.controllerArrow,
        styles.arrowNext
      ),
      background: styles.background,
      size: 's',
      isHideAtEdge: false
    },
    spaceBetween: 16,
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    },
    ...restSwiperOptions
  };

  const handleCancel = useCallback((): void => {
    setModalInfoMessage(null);
  }, []);

  const handleAccept = useCallback((): void => {
    if (!modalInfoMessage) {
      return;
    }
    window.location.href = modalInfoMessage.url;
  }, [modalInfoMessage]);

  const imageHeightPercentage = useImageHeightPercentage({ bannerType });

  const memoSlides = useMemo(
    () =>
      filteredSlides.map((slide, index) => (
        <Slide
          index={index}
          slide={slide as unknown as SlideProps['slide']}
          key={slide.id}
          home={home}
          language={language}
          LocalizedLink={LocalizedLink as SlideProps['LocalizedLink']}
          HTMLSnippet={HTMLSnippet}
          getImgUrl={getImgUrl}
          paddingBottom={
            imageHeightPercentage as unknown as SlideProps['paddingBottom']
          }
          handleClickOnMove={clickOnSlide}
          classNames={{
            slideImg: clsx(styles.sliderImage, sliderImage),
            slideSkeleton: styles.slideSkeleton
          }}
          CachedImageComponent={CachedImage}
        />
      )),
    [
      filteredSlides,
      imageHeightPercentage,
      home,
      language,
      getImgUrl,
      clickOnSlide,
      sliderImage
    ]
  );

  if (!memoSlides.length) {
    return null;
  }

  return (
    <Box className={clsx(styles.sliderContainer, sliderWrapper)}>
      <SwiperCarousel
        key={language}
        className={clsx(styles.slider, slider)}
        dotsWrapper={styles.sliderDots}
        classNames={{
          container: clsx(styles.sliderContainer, sliderContainer),
          slideWrapper: styles.slide
        }}
        {...options}
      >
        {memoSlides}
      </SwiperCarousel>

      {modalInfoMessage && (
        <ModalDialog
          acceptTitle={t('web.confirmDialog.confirmButton')}
          closeTitle={t('web.confirmDialog.declineButton')}
          onCancel={handleCancel}
          onAccept={handleAccept}
          onBlur={handleCancel}
          intentAccept="primary"
          actionTypeAccept="color1"
          intentCancel="secondary"
          actionTypeCancel="color1"
          title={t('web.confirmDialog.title')}
          classNames={{
            contentClass: styles.contentClassOverlay,
            wrapperClass: styles.wrapperClassOverlay
          }}
        >
          <AText color="po_txt_color_1" breed="B" size="l">
            {t(modalInfoMessage.message)}
          </AText>
        </ModalDialog>
      )}
    </Box>
  );
};
