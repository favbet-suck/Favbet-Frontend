/* eslint-disable react/no-array-index-key */
import { useRef, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNativeAppStore } from '@namespace/native-app';
import {
  getPromoImage,
  PROMO_TYPES,
  PromotionsBack,
  TournamentTakePartButton
} from '@namespace/promotions';
import { useHistory, useMatchPath } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { useGetImage } from '@namespace/themes';
import { BannerImage } from '../Promo/BannerImage';
import { PromotionGamesSection } from '../Promo/PromotionGamesSection';
import { TournamentLeaderboard } from '../Promo/TournamentLeaderboard';
import { useGetPromoImageByTheme } from '../Promo/utils/useGetPromoImageByTheme';
import { SimilarPromotions } from '../SimilarPromotions';

import styles from './index.module.css';

export const Promotion = (props) => {
  const [isError, setIsError] = useState(false);
  const {
    isAvailableForUserView = false,
    promoId,
    currentPromo = {},
    activePromoType,
    isTournamentYouAreLabelInShown = false,
    promoShortDescription,
    filteredSegments,
    isTournamentTakePartSectionShown,
    userInfoLoaded,
    isTournamentTakePartSectionButtonShown = false,
    promoLink,
    promoLongDescription,
    isTournamentStarted,
    showYouMayBeInterestedIn,
    currentDefaultImageLink,
    currentDefaultImageLinkDark,
    currentImagesPerLanguage,
    currentCurrency
  } = props;

  const { language, t } = useI18n();
  const { isNativeApp } = useNativeAppStore();
  const { isMobile, realPageType } = useDeviceStore();
  const getImg = useGetImage();
  const tournamentLeaderboardRef = useRef(null);
  const {
    defaultDescriptionTranslationKey,
    defaultDescriptionSnippetId,
    showTimerInsteadPeriod,
    titleTranslationKey,
    promotionPageItems = [],
    mayBeInterestedIn = [],
    settingsPerCurrency = []
  } = currentPromo;

  const { goBack, replace } = useHistory();
  const { promotions } = useGeneralRoutes();

  const promoMatch = useMatchPath([`${promotions}/promo/:id`], {
    isReturnFullMatch: true
  });
  const tournamentMatch = useMatchPath([`${promotions}/tournament/:id`], {
    isReturnFullMatch: true
  });

  const getPromoImageByTheme = useGetPromoImageByTheme({
    isNeedWideImage: true
  });

  const defaultPromoImage = getPromoImageByTheme(
    currentDefaultImageLink,
    currentDefaultImageLinkDark
  );

  const promoImage = getPromoImage(
    settingsPerCurrency,
    currentImagesPerLanguage,
    language,
    realPageType,
    currentCurrency,
    getPromoImageByTheme
  );

  const bannerImage =
    (isError ? defaultPromoImage : promoImage) || defaultPromoImage;

  const isPromotionPage = activePromoType === PROMO_TYPES.promotion;

  const handleClick = () => {
    const isExternal = !window.history.state || !window.history.state.idx;

    if (isExternal && !isEmpty(promoMatch)) {
      return replace(`${promotions}/promotions/all/`);
    }

    if (isExternal && !isEmpty(tournamentMatch)) {
      return replace(`${promotions}/tournaments/all/`);
    }

    return goBack();
  };

  if (!isAvailableForUserView) {
    return null;
  }
  return (
    <Box className={styles.wrapper} direction="column">
      {(titleTranslationKey || promoId) && !isNativeApp && (
        <PromotionsBack
          title={t(`${titleTranslationKey}`, promoId)}
          className={styles.goBackWrapper}
          onClick={handleClick}
        />
      )}
      {/*
        FYI: each promotionPageItem intentionally includes index in key for key's uniqueness, items can't be reordered as of now, so that's ok.
        another possible solution - add uniq id for each promo page item during promos normalize stage

        FYI 2: "prizeAndTimer" / "timerOrPeriod" components used only inside BannerImage component for this partner
      */}
      {promotionPageItems.map((item, index) => {
        if (item.item === 'bannerImage') {
          return (
            <BannerImage
              key={`${item.item}-${index}-banner-image-${bannerImage}`}
              imageSrc={bannerImage}
              setIsError={setIsError}
              isWithPrizeAndTimer={
                promotionPageItems[index + 1]?.item === 'prizeAndTimer'
              }
              isWithTimerOrPeriod={
                promotionPageItems[index + 1]?.item === 'timerOrPeriod'
              }
              promoData={currentPromo}
              showTimerInsteadPeriod={showTimerInsteadPeriod}
              activePromoType={activePromoType}
            />
          );
        }
        if (item.item === 'title') {
          return (
            <Box
              className={clsx(styles.title, styles.contentPadding)}
              align="center"
              data-role="promotion-item-title"
              key={`${item.item}-${index}-title`}
            >
              <AText
                size={isMobile ? '2xl' : '3xl'}
                breed="BU"
                color="txt_color_1"
              >
                {t(`${titleTranslationKey}`, promoId)}
              </AText>
            </Box>
          );
        }
        if (item.item === 'shortDescription') {
          return (
            <AText
              className={clsx(styles.shortDescription, styles.contentPadding)}
              breed="R"
              size="l"
              color="txt_color_4"
              data-role="promotion-item-short-description"
              key={`${item.item}-${index}-short-description`}
            >
              {t(
                `${promoShortDescription}`,
                t(`${defaultDescriptionTranslationKey}`)
              )}
            </AText>
          );
        }
        if (item.item === 'longDescription') {
          return (
            <Box
              data-role="promotion-item-longDescription"
              key={`${item.item}-${index}-long-description`}
              className={styles.longDescription}
            >
              <HTMLSnippet
                snippetId={promoLongDescription || defaultDescriptionSnippetId}
              />
            </Box>
          );
        }
        if (item.item === 'htmlSnippet') {
          const segmentedSnippetId = item?.segmentedSnippets?.find(
            ({ userSegments: snippetUserSegments }) =>
              filteredSegments(snippetUserSegments)
          )?.snippetId;

          return (
            <HTMLSnippet
              className={styles.contentPadding}
              data-role={`promotion-item-snippet-${item.snippetId}`}
              key={`${item.snippetId}-${index}-item-snippet-promotion`}
              snippetId={segmentedSnippetId || item.snippetId}
            />
          );
        }
        if (item.item === 'image') {
          let imageSrc;
          let imageDarkSrc;

          // temporary solution!! this condition will be deleted when per platform
          // functionality for promos images will be on prod envs
          if (item[realPageType]) {
            const { image, imageDark } = item[realPageType];

            imageSrc = image;
            imageDarkSrc = imageDark;
          } else {
            const { image, imageDark } = item || {};

            imageSrc = image;
            imageDarkSrc = imageDark;
          }

          return (
            <img
              src={getImg(imageSrc, imageDarkSrc)}
              alt="promoImage"
              data-role="promotion-item-image"
              key={`${item.item}-${index}-image`}
              className={clsx(styles.image, styles.contentPadding)}
            />
          );
        }
        if (item.item === 'translationKey') {
          return (
            <AText
              className={clsx(styles.shortDescription, styles.contentPadding)}
              breed="R"
              size={isMobile ? 'xl' : '2xl'}
              color="txt_color_4"
              data-role="promotion-item-translation-key"
              key={`${item.item}-${index}-translation-key`}
            >
              {t(`${item.translationKey}`)}
            </AText>
          );
        }
        if (
          item.item === 'takePartButton' &&
          isTournamentTakePartSectionShown &&
          userInfoLoaded
        ) {
          if (isTournamentTakePartSectionButtonShown) {
            return (
              <Box
                className={clsx(
                  styles.takePartButtonWrapper,
                  styles.contentPadding
                )}
                justify="center"
                key={`${item.item}-${index}-take-part-btn`}
              >
                <TournamentTakePartButton
                  tournamentId={currentPromo?.tournamentId}
                  promoId={currentPromo?.promoId}
                  loginRedirectTo={promoLink}
                  isUpdateLeaderboard={true}
                  className={styles.takePartButton}
                  actionType="color1"
                  intent="primary"
                  isNextButton={true}
                  size="l"
                />
              </Box>
            );
          }

          if (isTournamentYouAreLabelInShown) {
            return (
              <Box
                className={clsx(styles.youAreInWrapper, styles.contentPadding)}
                key={`${item.item}-${index}-label`}
              >
                <Box align="center" className={styles.youAreInButtonWrapper}>
                  <Button
                    intent="primary"
                    size="l"
                    actionType="color3"
                    disabled={true}
                    fullWidth={true}
                    data-role="tournaments-item-you-are-in-btn"
                  >
                    {t('web.tournaments.page.isparticipate')}
                  </Button>
                </Box>
              </Box>
            );
          }
        }
        if (item.item === 'leaderboard' && isTournamentStarted) {
          return (
            <Box
              key={`${item.item}-${index}`}
              justify="center"
              className={styles.contentPadding}
            >
              <TournamentLeaderboard
                promo={currentPromo}
                ref={tournamentLeaderboardRef}
                settingsPerCurrency={settingsPerCurrency}
              />
            </Box>
          );
        }
        if (item.item === 'games') {
          return (
            <Box
              className={styles.contentPadding}
              justify="center"
              key={`${item.item}-${index}-${item.actionLink}`}
            >
              <PromotionGamesSection
                defaultFeed={item.defaultFeed}
                segmentedFeeds={item.segmentedFeeds}
                actionLink={item.actionLink}
                serviceUrl={item.serviceUrl}
                promoLink={promoLink}
                category={item.category}
              />
            </Box>
          );
        }

        return null;
      })}
      {showYouMayBeInterestedIn && (
        <SimilarPromotions
          isPromotionPage={isPromotionPage}
          mayBeInterestedIn={mayBeInterestedIn}
        />
      )}
    </Box>
  );
};
