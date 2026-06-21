import {
  ComponentType,
  CSSProperties,
  ForwardedRef,
  ReactNode,
  useContext,
  useMemo,
  useState
} from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import {
  AText,
  DOTS_TYPE,
  ModalDialog,
  Slide,
  SwiperCarousel
} from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import {
  PageContext,
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { LazyResponsiveImage, useOnSlideMove } from '@namespace/common';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import { propsMerge, useGetImage, useGetThemeConfig } from '@namespace/themes';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { useFilteredBannerSlides } from '../../hooks/useFilteredBannerSlides';
import { ROTATION_TYPES } from './constants';

import styles from './index.module.css';

type SlideImagePerCurrency = {
  currency: string;
  imagePath: string;
  imagePathDark: string;
};

type SlideImage = {
  lang: string;
  imagePath: string;
  imagePathDark: string;
  imagesPerCurrency: SlideImagePerCurrency[];
};

type TabletSlide = {
  defaultImageLink: string;
  images: SlideImage[];
};

type BannerSlide = {
  id: string;
  name: string;
  source: string;
  defaultImageLink: string;
  defaultImageLinkDark?: string;
  images: SlideImage[];
  tablet: TabletSlide;
  action: string;
  url: string;
  userSegments?: string[];
  from?: string | null;
  to?: string | null;
};

type ExternalUrlMessage = {
  url: string;
  messageKey: string;
};

type ModalInfoMessage = {
  url: string;
  message: string;
};

type DotsConfig = {
  type?: string;
  color?: string;
  [key: string]: unknown;
};

type NavigationConfig = {
  arrows?: boolean;
  dots?: DotsConfig;
  [key: string]: unknown;
};

type ClassNames = {
  container?: string;
  [key: string]: unknown;
};

type SlideClassNames = {
  slideSkeleton?: string;
  [key: string]: unknown;
};

type CarouselBreakpoint = {
  slidesPerView: number;
  spaceBetween?: number;
};

type CarouselBreakpoints = {
  [breakpoint: number]: CarouselBreakpoint;
};

type BannerConfig = {
  slides?: BannerSlide[];
  height?: string;
  showOnlyFirstSlide?: boolean;
  navigation?: NavigationConfig;
  sliderStyleClassName?: string;
  rotation?: string;
  isNeedDots?: boolean;
  optimizeImages?: boolean;
  sizes?: string;
  sizesRange?: string;
  [key: string]: unknown;
};

type BannerProps = {
  id: string;
  isCustomDots?: boolean;
  isTwoSlidesPerView?: boolean;
  isSlideDraggable?: boolean;
  dotsConfig?: DotsConfig;
  classNames?: ClassNames;
  slideClassNames?: SlideClassNames;
  carouselProps?: Record<string, unknown>;
  isIgnoreHeightFromCMSConfig?: boolean;
  onAnyBannerImageLoad?: () => void;
};

type ExtendedMouseEvent = MouseEvent & {
  index?: number;
  slideId?: string;
  slideName?: string;
};

type ClickOnSlideParams = {
  event: ExtendedMouseEvent;
  slideId: string;
  slideName: string;
  index: number;
  url: string;
};

type PageContextValue = {
  page: {
    components?: Record<string, { config?: BannerConfig }>;
  };
};

const noop = () => {};

const Banner = ({
  id,
  isCustomDots = false,
  isTwoSlidesPerView = false,
  isSlideDraggable,
  dotsConfig = {},
  classNames = {},
  slideClassNames = {},
  isIgnoreHeightFromCMSConfig = false,
  carouselProps = {},
  onAnyBannerImageLoad = noop
}: BannerProps) => {
  const [modalInfoMessage, setModalInfoMessage] =
    useState<ModalInfoMessage | null>(null);
  const { page } = useContext<PageContextValue>(PageContext);
  const { components = {} } = page || {};
  const { config = {} } = components[id] || {};
  const { home = '' } = useGeneralRoutes();
  const bannerConfig = useGetThemeConfig('Banner');
  const {
    slides = [],
    height = '',
    showOnlyFirstSlide = false,
    navigation = {},
    sliderStyleClassName = '',
    rotation = ROTATION_TYPES.PAGES,
    isNeedDots = true,
    optimizeImages = false,
    sizes = '',
    sizesRange = '',
    ...otherConfig
  }: BannerConfig = propsMerge(config, bannerConfig);
  const otherSettings = useOtherSettings();
  const externalUrlConfirmMessages: ExternalUrlMessage[] = Array.isArray(
    otherSettings?.externalUrlConfirmMessages
  )
    ? otherSettings.externalUrlConfirmMessages
    : [];
  const { dots = {} }: NavigationConfig = navigation;
  const { t, language } = useI18n();
  const { pathname } = useLocation();
  const { setIsMove, handleClickOnMove } = useOnSlideMove();
  const { currency: userCurrency = null } = useActiveWalletFields(['currency']);
  const settingsContextValue = useContext(SiteSettingsContext);
  const settings = Array.isArray(settingsContextValue)
    ? settingsContextValue[0]
    : settingsContextValue;
  const { siteConfig = {} } = settings || {};
  const { defaultCurrency = '' } = siteConfig;
  const currentCurrency = userCurrency || defaultCurrency;
  const isSlidesRotationType = rotation === ROTATION_TYPES.SLIDES;
  const { slideLinkClassName = '' } = slideClassNames;

  const getImgUrl = useGetImage();
  const logAmplitude = useLogAmplitude();
  const filteredSlides = useFilteredBannerSlides({
    slides,
    showOnlyFirstSlide
  });
  const isOnlyOneSlide = filteredSlides.length === 1;

  const isDotsVisible =
    dots && !showOnlyFirstSlide && !isCustomDots && isNeedDots;

  const options = {
    ...otherConfig,
    navigation: {
      ...navigation,
      ...(isOnlyOneSlide
        ? {
            arrows: false
          }
        : {}),
      dots:
        (filteredSlides.length > 1 && isDotsVisible) ||
        (dots &&
          isCustomDots &&
          filteredSlides.length > 2 &&
          !showOnlyFirstSlide)
          ? {
              ...dots,
              type: DOTS_TYPE.SMALL,
              color: 'accent_color_6',
              ...dotsConfig
            }
          : {}
    },
    classNames: {
      container: clsx(
        isDotsVisible && filteredSlides.length === 1 && styles.dotsPadding,
        isSlidesRotationType && styles.slidesRotationCarouselWrapper,
        isSlidesRotationType &&
          filteredSlides.length === 1 &&
          styles.slidesRotationCarouselWrapperOneSlide,
        classNames?.container
      )
    }
  };

  const handleCancel = () => {
    setModalInfoMessage(null);
  };

  const handleAccept = () => {
    if (modalInfoMessage) {
      window.location.href = modalInfoMessage.url;
    }
  };

  const preparedSlides = useMemo(() => {
    const getExternalUrlMessage = (url: string): string | null => {
      if (externalUrlConfirmMessages.length) {
        for (const item of externalUrlConfirmMessages) {
          if (url.includes(item.url)) {
            return item.messageKey;
          }
        }
      }

      return null;
    };

    const clickOnSlide = ({
      event,
      slideId,
      slideName,
      index,
      url
    }: ClickOnSlideParams): void => {
      logAction(LOG_ACTIONS.BANNER_CLICK, {
        index: index + 1,
        promotionId: slideId,
        promotionName: slideName,
        locationId: pathname.replace(/\//g, '')
      });
      logAmplitude({
        actionName: LOG_ACTIONS.BANNER_OPEN,
        attributes: {
          entry_point: 'banner',
          position: index + 1,
          banner_name: slideName
        },
        isMatchPath: true
      });
      const externalMessage = getExternalUrlMessage(url);

      if (externalMessage) {
        event.preventDefault();
        setModalInfoMessage({ url, message: externalMessage });
      }
    };

    return filteredSlides.map((slide: BannerSlide, index: number) => (
      <Slide
        handleClickOnMove={(event: ExtendedMouseEvent) =>
          handleClickOnMove(event, () =>
            clickOnSlide({
              event,
              slideId: slide.id,
              slideName: slide.name,
              index,
              url: slide.url
            })
          )
        }
        slide={slide}
        key={slide.id}
        home={home}
        language={language}
        LocalizedLink={
          LocalizedLink as ComponentType<{
            to: string;
            onClick?: (event: MouseEvent) => void;
            children: ReactNode;
            style?: CSSProperties | string;
            ref?: ForwardedRef<HTMLAnchorElement>;
            rel?: string;
            className?: string;
          }>
        }
        HTMLSnippet={HTMLSnippet}
        currentCurrency={currentCurrency}
        className={clsx([
          isSlidesRotationType && styles.slidesRotationSlideWrapper,
          sliderStyleClassName,
          slideLinkClassName
        ])}
        classNames={{
          ...(isSlidesRotationType && {
            slideSkeleton: styles.sliderSlideSkeleton
          }),
          ...slideClassNames
        }}
        getImgUrl={getImgUrl}
        onSlideImageLoad={onAnyBannerImageLoad}
        {...(isSlideDraggable !== undefined && { draggable: isSlideDraggable })}
        ImageComponent={
          isEmpty(bannerConfig) || optimizeImages ? (
            <LazyResponsiveImage
              srcSetUnitsType="w"
              sizes={sizes || '(max-width: 1024px) 90vw, calc(100vw - 350px)'} // 350px - in-house JP on desktop
              sizesRange={sizesRange || '640-3840'}
              fullWidth={true}
            />
          ) : undefined
        }
      />
    ));
  }, [
    filteredSlides,
    externalUrlConfirmMessages,
    pathname,
    logAmplitude,
    home,
    language,
    currentCurrency,
    isSlidesRotationType,
    sliderStyleClassName,
    slideClassNames,
    getImgUrl,
    isSlideDraggable,
    bannerConfig,
    optimizeImages,
    sizes,
    sizesRange,
    handleClickOnMove,
    onAnyBannerImageLoad
  ]);

  const getActualBreakpoints = (): CarouselBreakpoints => {
    if (isTwoSlidesPerView && filteredSlides.length > 2) {
      return {
        0: { slidesPerView: 1.1, spaceBetween: 4 },
        480: { slidesPerView: 1.4 },
        580: { slidesPerView: 1.7 },
        750: { slidesPerView: 2.15 },
        1024: { slidesPerView: 1.4 },
        1200: { slidesPerView: 1.8 },
        1350: { slidesPerView: 2.03 },
        1410: { slidesPerView: 2.15 }
      };
    }
    if (isSlidesRotationType) {
      return {
        0: {
          slidesPerView: isOnlyOneSlide ? 1 : 1.1,
          spaceBetween: isOnlyOneSlide ? 0 : 8
        },
        1024: { slidesPerView: 1 }
      };
    }
    return {
      0: { slidesPerView: 1 }
    };
  };

  if (preparedSlides.length) {
    return (
      <>
        <SwiperCarousel
          data-role="banner-wrapper"
          setIsMove={setIsMove}
          spaceBetween={0}
          {...options}
          style={!isIgnoreHeightFromCMSConfig ? { height } : {}}
          slidesPerView={
            // eslint-disable-next-line no-nested-ternary
            isTwoSlidesPerView && filteredSlides.length > 2
              ? 2.15
              : isSlidesRotationType && !isOnlyOneSlide
                ? 1.1
                : 1
          }
          circular={true}
          breakpoints={getActualBreakpoints()}
          carouselName="banner"
          {...carouselProps}
        >
          {preparedSlides}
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
      </>
    );
  }

  return null;
};

export default Banner;
