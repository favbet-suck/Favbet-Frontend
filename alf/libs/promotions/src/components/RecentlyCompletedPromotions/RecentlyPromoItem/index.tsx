import { forwardRef, useContext, useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import { ResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useGetImage } from '@namespace/themes';
import { useActiveWalletFields } from '@namespace/user/src/store';
import DateTime from '../../../common/DateTime';
import { PROMOTION_ITEM_TYPES } from '../../../constants';
import { useGetPromotionPageRouteByPromoItemType } from '../../../hooks';
import { PromotionType, SiteSettings } from '../../../store/types';
import getPromoImage from '../../../utils/getPromoImage';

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

type RecentlyPromoItemProps = {
  promo: PromotionType;
  index: number;
  pathTag: string;
};

export const RecentlyPromoItem = forwardRef<
  HTMLDivElement,
  RecentlyPromoItemProps
>(({ promo, index, pathTag }: RecentlyPromoItemProps, ref) => {
  const [isError, setIsError] = useState(false);
  const [isShown, setIsShown] = useState(false);
  const { isDesktopDevice, realPageType } = useDeviceStore();
  const [settings]: [SiteSettings] = useContext(SiteSettingsContext);
  const { t, language } = useI18n();
  const { push } = useHistory();
  const {
    promoId,
    titleTranslationKey,
    title,
    defaultImageLink,
    defaultImageLinkDark,
    periodEnd,
    settingsPerCurrency = [],
    imagesPerLanguage = [],
    actionLink,
    imageLink,
    imageLinkDark
  } = promo;
  const promoPageRoute = useGetPromotionPageRouteByPromoItemType({
    activePromoItemType:
      promo.type as (typeof PROMOTION_ITEM_TYPES)[keyof typeof PROMOTION_ITEM_TYPES]
  });
  const redirectLink = actionLink || `${promoPageRoute}/${promoId}`;
  const { currency: userCurrency = null } = useActiveWalletFields(['currency']);
  const { siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const currentCurrency = userCurrency || defaultCurrency;
  const getImg = useGetImage();

  let currentDefaultImageLink = defaultImageLink;
  let currentDefaultImageLinkDark = defaultImageLinkDark;
  let currentImagesPerLanguage = isUsePlex
    ? { imageLink, imageLinkDark }
    : imagesPerLanguage;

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

  const defaultPromoImage = getImg(
    currentDefaultImageLink,
    currentDefaultImageLinkDark
  );

  const recentlyPromoImage = getPromoImage(
    settingsPerCurrency,
    currentImagesPerLanguage,
    language,
    realPageType,
    currentCurrency,
    getImg
  );

  const handleClick = () => {
    logAction(LOG_ACTIONS.PROMO_RECENTLY_COMPLETED, {
      index,
      promoId,
      periodEnd,
      promoName: t(`${titleTranslationKey}`, promoId),
      promoCategory: pathTag
    });
    push(redirectLink);
  };

  return (
    <Box
      ref={ref}
      direction="column"
      className={styles.recentlyPromoItem}
      onMouseEnter={() => setIsShown(true)}
      onMouseLeave={() => setIsShown(false)}
      onClick={!isDesktopDevice ? handleClick : undefined}
      data-role="promotions-item"
    >
      <Box>
        <ResponsiveImage
          src={
            (isError ? defaultPromoImage : recentlyPromoImage) ||
            defaultPromoImage
          }
          className={styles.recentlyPromoImage}
          onError={() => setIsError(true)}
          alt="promoImage"
          data-role="promotions-item-image"
          srcSetUnitsType="w"
          sizes="300px"
          sizesRange="256-1080"
        />
        {isShown && isDesktopDevice && (
          <Box
            className={styles.layout}
            align="center"
            justify="center"
            data-role="promotions-item-layout"
          >
            <Button
              intent="secondary"
              size="m"
              actionType="color4"
              onClick={handleClick}
              data-role="promotions-item-layout-btn"
            >
              {t(
                promoItemTypeToTermsTransKey[
                  promo.type as keyof typeof promoItemTypeToTermsTransKey
                ]
              )}
            </Button>
          </Box>
        )}
      </Box>
      <Box
        className={styles.tagsWrapper}
        justify="between"
        align="center"
        padding="xs"
      >
        <Box
          className={styles.promotionsItemTag}
          align="center"
          data-role="promotions-item-tag-isOver"
        >
          <AText breed="BU" size="xs" color="txt_color_3">
            {t(`web.promo.tag.isover`, 'Is over')}
          </AText>
        </Box>
        <DateTime
          isRecentlyPromo={true}
          showTimerInsteadPeriod={false}
          promoData={promo}
          dateTextColor="txt_color_3"
          dateTextSize="l"
          activePromoType={promo.type}
        />
      </Box>
      <AText
        breed="B"
        size="l"
        color="txt_color_3"
        data-role="promotions-item-title"
        overflow="ellipsis"
        className={styles.recentlyPromoTitle}
      >
        {isUsePlex ? title || promoId : t(`${titleTranslationKey}`, promoId)}
      </AText>
    </Box>
  );
});
