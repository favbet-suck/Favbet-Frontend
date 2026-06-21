import { forwardRef, useContext, useState } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { ResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { getCountryIdFromCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useGetImage, useThemeComponents } from '@namespace/themes';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { PROMOTION_ITEM_TYPES } from '../../constants';
import { useGetPromotionPageRouteByPromoItemType } from '../../hooks';
import { PromoItemWrapperProps, SiteSettings } from '../../store/types';
import getPromoImage from '../../utils/getPromoImage';
import { PromoItem as PromoItemDefault } from './component/PromoItem';

import styles from './index.module.css';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const promoItemTypeToTermsTransKey = {
  [PROMOTION_ITEM_TYPES.PROMOTION]: 'web.promotions.button.terms',
  [PROMOTION_ITEM_TYPES.TOURNAMENT]: 'web.tournaments.button.terms',
  [PROMOTION_ITEM_TYPES.BONUS]: 'web.bonuses.button.terms',
  [PROMOTION_ITEM_TYPES.WIDGET]: 'web.widget.button.terms'
};

export const PromotionsItemWrapper = forwardRef<
  HTMLElement,
  PromoItemWrapperProps
>(
  (
    {
      promo,
      isSimilarPromo = false,
      currentPromo = '',
      tagPath = '',
      index,
      gap,
      customClassNames = {},
      isNeedWideImage,
      isNeedLink = false,
      className
    }: PromoItemWrapperProps,
    ref
  ) => {
    const [isError, setIsError] = useState(false);
    const [isShown, setIsShown] = useState(false);
    const { t, language } = useI18n();
    const { push } = useHistory();
    const {
      promoId,
      titleTranslationKey,
      defaultImageLink,
      defaultImageLinkDark,
      settingsPerCurrency = [],
      imagesPerLanguage = [],
      imageLink,
      imageLinkDark,
      type
    } = promo || {};
    const { isMobile, isDesktopDevice, realPageType } = useDeviceStore();
    const { currency: userCurrency = null } = useActiveWalletFields([
      'currency'
    ]);
    const { promotion } = useGeneralRoutes();
    const [settings]: [SiteSettings] = useContext(SiteSettingsContext);
    const { promoTags, siteConfig } = settings;
    const { defaultCurrency } = siteConfig;
    const currentCurrency = userCurrency || defaultCurrency;
    const promoPageRoute = useGetPromotionPageRouteByPromoItemType({
      activePromoItemType:
        type as (typeof PROMOTION_ITEM_TYPES)[keyof typeof PROMOTION_ITEM_TYPES]
    });
    const promoLink = `${promoPageRoute || promotion}/${promoId}`;
    const logAmplitude = useLogAmplitude();
    let currentDefaultImageLink = defaultImageLink;
    let currentDefaultImageLinkDark = defaultImageLinkDark;
    let currentImagesPerLanguage = isUsePlex
      ? { imageLink, imageLinkDark }
      : imagesPerLanguage;

    const cookieCountryId = getCountryIdFromCookie();

    // temporary solution!! this condition will be deleted when per platform
    // functionality for promos images will be on prod envs
    if (!isUsePlex && promo[realPageType]) {
      const {
        defaultImageLink: defaultImageLinkForPlatform,
        defaultImageLinkDark: defaultImageLinkDarkForPlatform,
        imagesPerLanguage: imagesPerLanguageForPlatform
      } = promo[realPageType];

      currentDefaultImageLink = defaultImageLinkForPlatform;
      currentDefaultImageLinkDark = defaultImageLinkDarkForPlatform;
      currentImagesPerLanguage = imagesPerLanguageForPlatform;
    }

    const getImg = useGetImage();
    const defaultPromoImage = getImg(
      currentDefaultImageLink,
      currentDefaultImageLinkDark
    );

    const promoImage = getPromoImage(
      settingsPerCurrency,
      currentImagesPerLanguage,
      language,
      realPageType,
      currentCurrency,
      getImg
    );

    const {
      promotionsItemContainer = '',
      similarPromo = '',
      layoutBtn = '',
      layout = '',
      promoImage: customPromoImage = ''
    } = customClassNames;

    const handleClickPromo = () => {
      logAmplitude({
        actionName: LOG_ACTIONS.BANNER_OPEN,
        attributes: {
          entry_point: 'promos',
          ...(index && { position: index }),
          banner_name: promoId
        },
        isMatchPath: true
      });
      logAction(
        isSimilarPromo
          ? LOG_ACTIONS.PROMO_SIMILAR_CLICK
          : LOG_ACTIONS.PROMO_CLICK,
        {
          index,
          promoCategory: isSimilarPromo
            ? `From gameId: ${currentPromo}`
            : tagPath,
          promoId,
          promoName: t(`${titleTranslationKey}`, promoId),
          location: cookieCountryId
        }
      );
      if (!isNeedLink) {
        push(promoLink);
      }
    };

    const additionalProps = {
      ref,
      gap,
      isSimilarPromo,
      setIsShown,
      isDesktopDevice,
      isMobile,
      handleClickPromo,
      isError,
      defaultPromoImage,
      promoImage,
      isShown,
      setIsError,
      promoItemTypeToTermsTransKey,
      promoTags,
      PROMOTION_ITEM_TYPES,
      t
    };

    // FYI "PromoItem" used for ua13, whole "PromotionsItemWrapper" used for cc2.
    // ideally, we should use "PromotionsItemWrapper" realization for both, need to refactor
    const {
      PromotionsItemWrapper: PartnerPromotionsItemWrapper,
      PromoItem = PromoItemDefault
    } = useThemeComponents();

    if (PartnerPromotionsItemWrapper) {
      return (
        <PartnerPromotionsItemWrapper
          promo={promo}
          handleClickPromo={handleClickPromo}
          defaultPromoImage={defaultPromoImage}
          promoImage={promoImage}
          link={promoLink}
          ref={ref}
          currentDefaultImageLink={currentDefaultImageLink}
          currentDefaultImageLinkDark={currentDefaultImageLinkDark}
          currentImagesPerLanguage={currentImagesPerLanguage}
          isNeedWideImage={isNeedWideImage}
          realPageType={realPageType}
          currentCurrency={currentCurrency}
          className={className}
        />
      );
    }

    return (
      <Box
        ref={ref}
        style={gap ? { marginRight: gap } : undefined}
        className={clsx([
          styles.promotionsItemContainer,
          promotionsItemContainer,
          isSimilarPromo && styles.similarPromo,
          isSimilarPromo && similarPromo,
          className
        ])}
        direction="column"
        justify="start"
        align="center"
        onMouseEnter={() => setIsShown(true)}
        onMouseLeave={() => setIsShown(false)}
        onClick={
          isDesktopDevice && isSimilarPromo ? undefined : handleClickPromo
        }
        data-role="promotions-item"
      >
        <Box className={styles.promotionsItemWrapper} justify="center">
          <ResponsiveImage
            src={
              (isError ? defaultPromoImage : promoImage) || defaultPromoImage
            }
            className={clsx([
              styles.promoImage,
              customPromoImage,
              isShown &&
                isDesktopDevice &&
                !isSimilarPromo &&
                styles.imageScaled
            ])}
            onError={() => setIsError(true)}
            alt="promoImage"
            data-role="promotions-item-image"
            srcSetUnitsType="w"
            sizes={
              isSimilarPromo
                ? '(max-width: 1024px) 300px, 425px'
                : '(max-width: 480px) 100vw, (max-width: 1024px) 50vw, (max-width: 1355px) calc((100vw - 128px) / 2), 605px'
            }
            sizesRange="640-1920"
          />
          {isShown &&
            isDesktopDevice &&
            (isSimilarPromo ? (
              <Box
                className={clsx(styles.layoutBtn, layoutBtn)}
                align="center"
                justify="center"
                data-role="promotions-item-terms-layout"
              >
                <Button
                  intent="secondary"
                  size="m"
                  actionType="color4"
                  onClick={handleClickPromo}
                  data-role="promotions-item-layout-btn"
                >
                  {t(
                    promoItemTypeToTermsTransKey[
                      promo.type as keyof typeof promoItemTypeToTermsTransKey
                    ]
                  )}
                </Button>
              </Box>
            ) : (
              <div
                className={clsx(styles.layout, layout)}
                data-role="promotions-item-layout"
              />
            ))}
        </Box>
        <PromoItem promo={promo} {...additionalProps} />
      </Box>
    );
  }
);
