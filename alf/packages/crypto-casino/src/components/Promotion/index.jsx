/* eslint-disable react/no-array-index-key */
import { useMemo, useRef, useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { OPTIMOVE_EVENTS } from '@namespace/analytics';
import { InnerHtmlContent, Meta } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNativeAppStore } from '@namespace/native-app';
import {
  getPromoImage,
  PromotionsBack,
  TournamentTakePartButton
} from '@namespace/promotions';
import { useHistory } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { useGetImage } from '@namespace/themes';
import { BannerImage } from '../Promo/BannerImage';
import { PromotionGamesSection } from '../Promo/PromotionGamesSection';
import { TournamentLeaderboard } from '../Promo/TournamentLeaderboard';
import { useGetPromoImageByTheme } from '../Promo/utils/useGetPromoImageByTheme';
import { useLogPromoOptimove } from '../Promo/utils/useLogPromoOptimove';
import { SimilarPromotions } from '../SimilarPromotions';

import styles from './index.module.css';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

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

  const { language, t, f } = useI18n();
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
    settingsPerCurrency = [],
    showFrom,
    showTo,
    actionLink,
    defaultDescription,
    defaultDescriptionSnippet,
    title
  } = currentPromo;

  const { push } = useHistory();

  const replacers = useMemo(
    () => [
      t(titleTranslationKey),
      f.getDateTime({ date: showFrom }).toFormat('LLLL yyyy'),
      f.getDateTime({ date: showTo }).toFormat('LLLL yyyy'),
      f.getDateTime().toFormat('yyyy')
    ],
    [titleTranslationKey, showFrom, showTo, f, t]
  );

  const onOptimoveLog = useLogPromoOptimove({
    eventName: OPTIMOVE_EVENTS.TOURNAMENT_TAKE_PART,
    promoId
  });

  const getPromoImageByTheme = useGetPromoImageByTheme({
    isNeedWideImage: !isMobile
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

  const onSuccess = () => {
    push(actionLink);
  };

  return isAvailableForUserView ? (
    <>
      <Meta replacers={replacers} />
      <Box className={styles.wrapper} direction="column">
        {(titleTranslationKey || promoId) && !isNativeApp && (
          <PromotionsBack
            title={
              isUsePlex
                ? title || promoId
                : t(`${titleTranslationKey}`, promoId)
            }
            className={styles.goBackWrapper}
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
                className={styles.title}
                align="center"
                data-role="promotion-item-title"
                key={`${item.item}-${index}-title`}
              >
                <AText
                  size={isMobile ? '2xl' : '3xl'}
                  breed="BU"
                  color="txt_color_1"
                >
                  {isUsePlex
                    ? title || promoId
                    : t(`${titleTranslationKey}`, promoId)}
                </AText>
              </Box>
            );
          }
          if (item.item === 'shortDescription') {
            return (
              <AText
                className={styles.shortDescription}
                breed="R"
                size="l"
                color="txt_color_4"
                data-role="promotion-item-short-description"
                key={`${item.item}-${index}-short-description`}
              >
                {t(
                  `${promoShortDescription}`,
                  isUsePlex
                    ? defaultDescription
                    : t(`${defaultDescriptionTranslationKey}`)
                )}
              </AText>
            );
          }
          if (item.item === 'longDescription') {
            return isUsePlex ? (
              <InnerHtmlContent
                html={promoLongDescription || defaultDescriptionSnippet}
                data-role="promotion-item-longDescription"
                key={`${item.item}-${index}-long-description`}
              />
            ) : (
              <HTMLSnippet
                snippetId={promoLongDescription || defaultDescriptionSnippetId}
                data-role="promotion-item-longDescription"
                key={`${item.item}-${index}-long-description`}
              />
            );
          }
          if (item.item === 'htmlSnippet') {
            const segmentedSnippetId = item?.segmentedSnippets?.find(
              ({ userSegments: snippetUserSegments }) =>
                filteredSegments(snippetUserSegments)
            )?.snippetId;

            return (
              <HTMLSnippet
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
                className={styles.image}
              />
            );
          }
          if (item.item === 'translationKey') {
            return (
              <AText
                className={styles.shortDescription}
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
                  className={styles.takePartButtonWrapper}
                  justify="center"
                  key={`${item.item}-${index}-take-part-btn`}
                >
                  <TournamentTakePartButton
                    tournamentId={currentPromo?.tournamentId}
                    promoId={currentPromo?.promoId}
                    loginRedirectTo={promoLink}
                    className={styles.takePartButton}
                    isUpdateLeaderboard={true}
                    actionType="color1"
                    intent="primary"
                    isNextButton={true}
                    size="l"
                    onClick={onOptimoveLog}
                    onSuccess={onSuccess}
                  />
                </Box>
              );
            }

            if (isTournamentYouAreLabelInShown) {
              return (
                <Box
                  className={styles.playWrapper}
                  key={`${item.item}-${index}-label`}
                >
                  <Box align="center" className={styles.playButtonWrapper}>
                    <Button
                      intent="primary"
                      size="l"
                      actionType="color3"
                      disabled={!actionLink}
                      fullWidth={true}
                      data-role="tournaments-item-play-btn"
                      onClick={onSuccess}
                    >
                      {t('web.tournaments.button.play')}
                    </Button>
                  </Box>
                </Box>
              );
            }
          }
          if (item.item === 'leaderboard' && isTournamentStarted) {
            return (
              <Box key={`${item.item}-${index}`} justify="center">
                <TournamentLeaderboard
                  promo={currentPromo}
                  promoLink={promoLink}
                  ref={tournamentLeaderboardRef}
                />
              </Box>
            );
          }
          if (item.item === 'games') {
            return (
              <Box
                className={styles.gamesSectionWrapper}
                justify="center"
                key={`${item.item}-${index}-${item.actionLink}`}
              >
                <PromotionGamesSection
                  defaultFeed={item.defaultFeed}
                  segmentedFeeds={item.segmentedFeeds}
                  actionLink={item.actionLink}
                  serviceUrl={item.serviceUrl}
                  promoLink={promoLink}
                />
              </Box>
            );
          }

          return null;
        })}
        {showYouMayBeInterestedIn && (
          <SimilarPromotions mayBeInterestedIn={mayBeInterestedIn} />
        )}
      </Box>
    </>
  ) : null;
};
