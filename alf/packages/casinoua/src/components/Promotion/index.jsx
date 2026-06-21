/* eslint-disable react/no-array-index-key */
import { useCallback, useRef, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { InnerHtmlContent } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { scrollToElement } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '@namespace/native-app';
import { TournamentTakePartButton } from '@namespace/promotions';
import { HTMLSnippet } from '@namespace/snippets';
import { useGetImage } from '@namespace/themes';
import DateTime from '../../common/DateTime';
import { BannerImage } from '../Promo/BannerImage';
import { PrizeAndTimer } from '../Promo/PrizeAndTimer';
import { PromotionGamesSection } from '../Promo/PromotionGamesSection';
import { TournamentLeaderboard } from '../Promo/TournamentLeaderboard';
import { SimilarPromotions } from '../SimilarPromotions';

import styles from './index.module.css';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

export const Promotion = (props) => {
  const [isLeaderboardVisible, setIsLeaderboardVisible] = useState(false);
  const [isError, setIsError] = useState(false);
  const {
    isAvailableForUserView = false,
    promoId,
    currentPromo = {},
    promotionGoBack,
    activePromoType,
    isTournamentYouAreLabelInShown = false,
    defaultPromoImage,
    promoImage,
    promoShortDescription,
    filteredSegments,
    isTournamentTakePartSectionShown,
    userInfoLoaded,
    isTournamentTakePartSectionButtonShown = false,
    promoLink,
    promoLongDescription,
    isTournamentStarted,
    showYouMayBeInterestedIn
  } = props;

  const { t } = useI18n();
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
    periodEnd,
    periodStart,
    defaultDescription,
    defaultDescriptionSnippet,
    title
  } = currentPromo;

  const bannerImage =
    (isError ? defaultPromoImage : promoImage) || defaultPromoImage;

  const handleLeaderboardVisibleChange = useCallback(
    (isVisible) => setIsLeaderboardVisible(isVisible),
    []
  );

  return isAvailableForUserView ? (
    <Box className={styles.wrapper} direction="column">
      {(titleTranslationKey || promoId) && !isNativeApp && (
        <Box onClick={promotionGoBack} margin="m" align="center">
          <Box>
            <Icon
              className={styles.backIcon}
              data-role="promotion-item-back-icon"
              name="icons/general/nav/back"
              color="txt_color_4"
              size="s"
            />
          </Box>
          <AText
            data-role="promotion-item-back-title"
            breed="BU"
            size="xl"
            color="txt_color_4"
          >
            {isUsePlex
              ? title || promoId
              : t(`${titleTranslationKey}`, promoId)}
          </AText>
        </Box>
      )}
      {/*
        FYI: each promotionPageItem intentionally includes index in key for key's uniqueness, items can't be reordered as of now, so that's ok.
        another possible solution - add uniq id for each promo page item during promos normalize stage
      */}
      {promotionPageItems.map((item, index) => {
        if (item.item === 'bannerImage') {
          return (
            <BannerImage
              key={`${item.item}-${index}-banner-image`}
              imageSrc={bannerImage}
              setIsError={setIsError}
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
                size={isMobile ? '3xl' : '4xl'}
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
        if (item.item === 'prizeAndTimer') {
          return (
            <PrizeAndTimer
              key={`${item.item}-${index}-prizeAndTimer`}
              promoData={currentPromo}
              showTimerInsteadPeriod={showTimerInsteadPeriod}
              activePromoType={activePromoType}
            />
          );
        }
        if (item.item === 'shortDescription') {
          return (
            <AText
              className={styles.shortDescription}
              breed="R"
              size="xl"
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
        if (item.item === 'timerOrPeriod') {
          return (
            <Box
              className={styles.dateTimeBlock}
              justify="center"
              data-role="promotion-item-time"
              key={`${item.item}-${index}-timer-or-period`}
            >
              <DateTime
                isWithExtraSpace={true}
                isFinishBtnWithBackground={true}
                showTimerInsteadPeriod={showTimerInsteadPeriod}
                periodStart={periodStart}
                periodEnd={periodEnd}
                isPromoItem={true}
                finishedTextColor="po_txt_color_2"
                dateTextColor="po_txt_color_2"
                dateTextSize="2xl"
                isColumnDirection={true}
                activePromoType={activePromoType}
              />
            </Box>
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
                  loginRedirectTo={promoLink}
                  className={styles.takePartButton}
                  isUpdateLeaderboard={true}
                  actionType="color4"
                  intent="primary"
                  isNextButton={true}
                  size="xl"
                />
              </Box>
            );
          }

          if (isTournamentYouAreLabelInShown) {
            return (
              <Box
                className={styles.youAreInWrapper}
                key={`${item.item}-${index}-label`}
              >
                <Box align="center">
                  <AText breed="B" size="xl" color="btn_quaternary_color_2">
                    {t('web.tournaments.page.isparticipate')}
                  </AText>
                </Box>
                {isLeaderboardVisible && (
                  <Box
                    className={styles.youAreInArrowWrapper}
                    onClick={() => {
                      scrollToElement(tournamentLeaderboardRef.current);
                    }}
                  >
                    <Icon
                      name="icons/general/down_s"
                      size="m"
                      color="btn_quaternary_color_2"
                    />
                  </Box>
                )}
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
                onLeaderboardVisibleChange={handleLeaderboardVisibleChange}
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
                defaultFeedCategory={item?.category}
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
  ) : null;
};
