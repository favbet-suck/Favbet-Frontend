import { forwardRef, useContext, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import {
  getPromoImage,
  PROMOTION_ITEM_TYPES,
  useGetPromotionPageRouteByPromoItemType,
  useGetTournamentServiceTournamentInfo
} from '@namespace/promotions';
import { useActiveWalletFields } from '@namespace/user/src/store';
import DateTime from '../components/DateTime';
import Tags from '../components/Tags';
import { useGetPromoImageByTheme } from '../utils/useGetPromoImageByTheme';
import { PromotionsSmallCardPrize } from './PromotionsSmallCardPrize';
import { PromotionsSmallCardTitle } from './PromotionsSmallCardTitle';

import styles from './index.module.css';

export const PromotionsSmallCard = forwardRef(
  (
    {
      promo,
      index,
      pathTag,
      showPromotionTags = true,
      isInterestedInView = false
    },
    ref
  ) => {
    const [isError, setIsError] = useState(false);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [settings] = useContext(SiteSettingsContext);
    const { realPageType } = useDeviceStore();
    const { t, language } = useI18n();
    const { splitCategories = [] } = useOtherSettings();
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
      showFrom
    } = promo;
    const promoPageRoute = useGetPromotionPageRouteByPromoItemType({
      activePromoItemType: promo.type
    });
    const { user: tournamentUserInfo = {} } =
      useGetTournamentServiceTournamentInfo(tournamentId);
    const isYouAreInTagShown =
      tournamentUserInfo.participant && !tournamentUserInfo.blocked;
    const redirectLink = `${promoPageRoute}/${promoId}`;
    const { currency: userCurrency = null } = useActiveWalletFields([
      'currency'
    ]);
    const { promoTags, siteConfig } = settings;
    const { defaultCurrency } = siteConfig;
    const currentCurrency = userCurrency || defaultCurrency;
    const currentDate = new Date();
    const periodEndDate = new Date(periodEnd);
    const isTournamentFinished = periodEndDate <= currentDate;
    const getPromoImageByTheme = useGetPromoImageByTheme({
      isNeedWideImage: false
    });
    // temporary solution!! this condition will be deleted when per platform
    // functionality for promos images will be on prod envs

    let currentDefaultImageLink = defaultImageLink;
    let currentDefaultImageLinkDark = defaultImageLinkDark;
    let currentImagesPerLanguage = imagesPerLanguage;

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

    const defaultPromoImage = getPromoImageByTheme(
      currentDefaultImageLink,
      currentDefaultImageLinkDark
    );

    const recentlyPromoImage = getPromoImage(
      settingsPerCurrency,
      currentImagesPerLanguage,
      language,
      realPageType,
      currentCurrency,
      getPromoImageByTheme
    );

    const handleClick = () => {
      logAction(LOG_ACTIONS.PROMO_RECENTLY_COMPLETED, {
        index,
        promoId,
        periodEnd,
        promoName: t(`${titleTranslationKey}`, promoId),
        promoCategory: pathTag
      });
    };

    const filteredTags = tags.filter((tag) => !splitCategories.includes(tag));

    return (
      <Box
        component={LocalizedLink}
        ref={ref}
        direction="column"
        className={clsx([
          styles.recentlyPromoItem,
          isError && styles.recentlyPromoItemError,
          isImageLoaded && styles.recentlyPromoItemLoaded
        ])}
        onClick={handleClick}
        to={redirectLink}
        data-role="promotions-item"
      >
        <img
          src={
            (isError ? defaultPromoImage : recentlyPromoImage) ||
            defaultPromoImage
          }
          className={clsx([
            styles.recentlyPromoImage,
            !isInterestedInView && styles.filterImage
          ])}
          onError={() => setIsError(true)}
          onLoad={() => setIsImageLoaded(true)}
          alt="promoImage"
          data-role="promotions-item-image"
        />
        {showPromotionTags &&
          (isInterestedInView && !isTournamentFinished ? (
            <Tags
              tags={
                isYouAreInTagShown
                  ? [...filteredTags, filteredTags]
                  : filteredTags
              }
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
              <AText breed="BU" size="xs" color="tag_txt_5">
                {t(`web.promo.tag.finished`, 'Finished')}
              </AText>
            </Box>
          ))}
        <Box className={styles.dateWrapper} justify="end" padding="0 s 0">
          <DateTime
            isRecentlyPromo={true}
            showTimerInsteadPeriod={false}
            periodStart={periodStart}
            periodEnd={periodEnd}
            dateTextColor="po_txt_color_1"
            dateTextSize="l"
            classNames={{ wrapperDate: styles.dateWrapperFinished }}
          />
        </Box>
        <Box className={styles.descriptionWrapper}>
          <Box
            className={styles.descriptionContainer}
            direction="column"
            justify="center"
            align="center"
          >
            <Box className={styles.descriptionBackground} />

            {promo.type === PROMOTION_ITEM_TYPES.TOURNAMENT ? (
              <PromotionsSmallCardPrize promo={promo} />
            ) : (
              <PromotionsSmallCardTitle promo={promo} />
            )}
          </Box>
        </Box>
      </Box>
    );
  }
);
