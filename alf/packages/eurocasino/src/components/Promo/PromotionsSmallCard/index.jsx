import { forwardRef, useContext, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import { ResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import {
  getPromoImage,
  PROMOTION_ITEM_TYPES,
  useGetPromotionPageRouteByPromoItemType,
  useGetTournamentServiceTournamentInfo
} from '@namespace/promotions';
import { useHistory } from '@namespace/router';
import { useGetImage } from '@namespace/themes';
import { useActiveWalletFields } from '@namespace/user/src/store';
import DateTime from '../../../common/DateTime';
import Tags from '../components/Tags';
import { PromotionsSmallCardPrize } from './PromotionsSmallCardPrize';
import { PromotionsSmallCardTitle } from './PromotionsSmallCardTitle';

import styles from './index.module.css';

export const PromotionsSmallCard = forwardRef(
  (
    {
      promo,
      index,
      pathTag,
      isInterestedInView = false,
      className,
      classNames = {}
    },
    ref
  ) => {
    const [isError, setIsError] = useState(false);
    const { currency: userCurrency = null } = useActiveWalletFields([
      'currency'
    ]);
    const [settings] = useContext(SiteSettingsContext);
    const { realPageType } = useDeviceStore();
    const { t, language } = useI18n();
    const { push } = useHistory();
    const {
      promoId,
      tournamentId,
      titleTranslationKey,
      defaultImageLink,
      defaultImageLinkDark,
      periodStart,
      periodEnd,
      tags,
      settingsPerCurrency = [],
      imagesPerLanguage = [],
      actionLink,
      showFrom
    } = promo;
    const promoPageRoute = useGetPromotionPageRouteByPromoItemType({
      activePromoItemType: promo.type
    });
    const { user: tournamentUserInfo = {} } =
      useGetTournamentServiceTournamentInfo(tournamentId);
    const isYouAreInTagShown =
      tournamentUserInfo.participant && !tournamentUserInfo.blocked;
    const redirectLink = actionLink || `${promoPageRoute}/${promoId}`;
    const { promoTags, siteConfig } = settings;
    const { defaultCurrency } = siteConfig;
    const currentCurrency = userCurrency || defaultCurrency;
    const currentDate = new Date();
    const periodEndDate = new Date(periodEnd);
    const isTournamentFinished = periodEndDate <= currentDate;
    const getImg = useGetImage();
    // temporary solution!! this condition will be deleted when per platform
    // functionality for promos images will be on prod envs

    let currentDefaultImageLink = defaultImageLink;
    let currentDefaultImageLinkDark = defaultImageLinkDark;
    let currentImagesPerLanguage = imagesPerLanguage;

    const promoTypeToItemClass = {
      [PROMOTION_ITEM_TYPES.PROMOTION]: styles.itemWrapperPromotion,
      [PROMOTION_ITEM_TYPES.TOURNAMENT]: styles.itemWrapperTournament
    };

    if (promo[realPageType]) {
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
        className={clsx([className])}
        onClick={handleClick}
        data-role="promotions-item"
      >
        <Box
          direction="column"
          className={clsx([
            styles.recentlyPromoItem,
            classNames?.contentWrapper,
            promoTypeToItemClass[promo.type]
          ])}
        >
          <ResponsiveImage
            src={
              (isError ? defaultPromoImage : recentlyPromoImage) ||
              defaultPromoImage
            }
            className={clsx([
              styles.recentlyPromoImage,
              !isInterestedInView && styles.filterImage
            ])}
            onError={() => setIsError(true)}
            alt="promoImage"
            data-role="promotions-item-image"
            srcSetUnitsType="w"
            sizes="300px"
            sizesRange="256-1080"
          />
          {isInterestedInView && !isTournamentFinished ? (
            <Tags
              tags={[...tags, ...(isYouAreInTagShown ? ['youAreIn'] : [])]}
              promoTagsConfig={promoTags}
              showFrom={showFrom}
              isTournamentParticipant={isYouAreInTagShown}
            />
          ) : (
            <Box
              className={styles.promotionsItemTag}
              align="center"
              data-role="promotions-item-tag-isOver"
            >
              <AText
                breed="B"
                size="xs"
                transform="uppercase"
                color="tag_txt_5"
              >
                {t(`web.promo.tag.isover`, 'Is over')}
              </AText>
            </Box>
          )}
          <Box className={styles.dateWrapper}>
            <DateTime
              isRecentlyPromo={true}
              showTimerInsteadPeriod={false}
              periodStart={periodStart}
              periodEnd={periodEnd}
              dateTextColor="po_txt_color_2"
              dateTextSize="l"
            />
          </Box>
          <Box className={styles.descriptionWrapper}>
            <Box
              className={styles.descriptionContainer}
              direction="column"
              justify="center"
            >
              {promo.type === PROMOTION_ITEM_TYPES.TOURNAMENT &&
              !isInterestedInView ? (
                <PromotionsSmallCardPrize promo={promo} />
              ) : (
                <PromotionsSmallCardTitle promo={promo} />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }
);
