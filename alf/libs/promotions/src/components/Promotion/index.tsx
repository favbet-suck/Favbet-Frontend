/* eslint-disable react/no-array-index-key */
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  SiteSettingsContext,
  useComponentConfig,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { InnerHtmlContent } from '@namespace/common';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { scrollToElement } from '@namespace/helpers';
import { LocalizedRedirect, useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { ErrorPage } from '@namespace/layout/src/components/Page/ErrorPage'; // @TODO remove usage of @namespace/layout
import { useNativeAppStore } from '@namespace/native-app';
import { useRouteParams } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { HTMLSnippet } from '@namespace/snippets';
import { useGetImage, useThemeComponents } from '@namespace/themes';
import {
  useActiveCurrency,
  useIsLoggedIn,
  useStatuses,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import BonusHunterPromotions from '../../common/BonusHunterPromotions';
import DateTime from '../../common/DateTime';
import { TournamentTakePartButton } from '../../common/TournamentTakePartButton';
import { PROMO_TYPES } from '../../constants';
import {
  useGetActivePromoType,
  useGetPromotionGoBack,
  useGetPromotionPageRouteByPromoType
} from '../../hooks';
import {
  promotionsActions,
  useGetTournamentServiceTournamentInfo,
  useHasPromotions,
  usePromoById,
  usePromotionsStore
} from '../../store';
import { PromotionType, SiteSettings } from '../../store/types';
import getPromoImage from '../../utils/getPromoImage';
import getPromoItemByCurrency from '../../utils/getPromoItemByCurrency';
import { BannerImage } from '../BannerImage';
import { PromotionGamesSection } from '../PromotionGamesSection';
import SimilarPromotions from '../SimilarPromotions';
import { TournamentLeaderboard } from '../TournamentLeaderboard';

import styles from './index.module.css';

const { FETCH_PROMOTIONS } = promotionsActions;

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const Promotion = () => {
  const [isLeaderboardVisible, setIsLeaderboardVisible] = useState(false);
  const isLoggedIn = useIsLoggedIn();
  const {
    isMobile,
    realPageType
  }: { isMobile: boolean; realPageType: 'mobile' | 'tablet' | 'desktop' } =
    useDeviceStore(); // remove after device store will be typed
  const [settings]: [SiteSettings] = useContext(SiteSettingsContext);
  const { isNativeApp } = useNativeAppStore();
  const isTournamentsLoaded = usePromotionsStore('isTournamentsLoaded');
  const hasPromotions = useHasPromotions();
  const platform = useGetPlatform();
  const {
    promotion,
    promotions: promotionsPath,
    tournament
  } = useGeneralRoutes();
  const { t, language } = useI18n();
  const { pathname } = useLocation();
  const { promoId } = useRouteParams(
    `${promotionsPath}/:promoItemType/:promoId`
  );
  const { userInfoLoaded } = useUserInfoLoaded();
  const currentPromo = usePromoById(promoId);
  const activePromoType = useGetActivePromoType();
  const { showYouMayBeInterestedIn } = useComponentConfig();
  const { Promotion: PartnerPromotion } = useThemeComponents();
  const { page404Config } = useOtherSettings();
  const page404Type = page404Config?.global;
  const isTournamentPage = activePromoType === PROMO_TYPES.tournament;
  const promoPageRoute = useGetPromotionPageRouteByPromoType({
    activePromoType:
      activePromoType as (typeof PROMO_TYPES)[keyof typeof PROMO_TYPES]
  });
  const promotionGoBack = useGetPromotionGoBack(activePromoType);
  const { isBonusHunter, isAddictedUser } = useStatuses();
  const userCurrency = useActiveCurrency();
  const { siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const currentCurrency = userCurrency || defaultCurrency;
  const isPromoDetailsPage =
    pathname.includes(`${promotion}/`) || pathname.includes(`${tournament}/`);
  const getImg = useGetImage();

  const promoLink = `${promoPageRoute}/${promoId}`;
  const filteredSegments = useUserSegmentsIncludes();

  const tournamentServiceTournamentInfo = useGetTournamentServiceTournamentInfo(
    currentPromo?.tournamentId ?? ''
  );

  const tournamentLeaderboardRef = useRef(null);

  const handleLeaderboardVisibleChange = useCallback(
    (isVisible: boolean) => setIsLeaderboardVisible(isVisible),
    []
  );

  const isAvailableForUserView = !isBonusHunter && !isAddictedUser;

  useEffect(() => {
    if (isPromoDetailsPage) {
      FETCH_PROMOTIONS({
        language,
        platform,
        promoIds: promoId,
        refetch: true
      });
    }
  }, [isPromoDetailsPage, language, platform, promoId]);

  if (userInfoLoaded && isPromoDetailsPage) {
    if (
      hasPromotions &&
      !isEmpty(currentPromo) &&
      (isBonusHunter || isAddictedUser)
    ) {
      return <BonusHunterPromotions />;
    }

    if (
      (hasPromotions && isEmpty(currentPromo)) ||
      (isTournamentPage && tournamentServiceTournamentInfo?.user?.blocked)
    ) {
      return (
        <ErrorPage
          errorCode="404"
          image={page404Type?.images}
          text={t(page404Type?.text) || t('404page.pageNotFound')}
          buttonText={t(page404Type?.buttonText) || t('404page.home')}
        />
      );
    }
  }

  if (!currentPromo) {
    return null;
  }

  const {
    defaultDescriptionTranslationKey,
    defaultDescriptionSnippetId,
    defaultDescription,
    defaultDescriptionSnippet,
    title,
    settingsPerCurrency = [],
    showTimerInsteadPeriod,
    titleTranslationKey,
    promotionPageItems = [],
    mayBeInterestedIn = [],
    periodStart,
    periodEnd,
    userSegments
  } = currentPromo as PromotionType;

  const currentPromoByPlatform = isUsePlex
    ? currentPromo
    : currentPromo[realPageType];
  const {
    defaultImageLink: currentDefaultImageLink,
    defaultImageLinkDark: currentDefaultImageLinkDark,
    imagesPerLanguage
  } = currentPromoByPlatform;

  const currentImagesPerLanguage = isUsePlex
    ? {
        imageLink: currentPromoByPlatform.imageLink,
        imageLinkDark: currentPromoByPlatform.imageLinkDark
      }
    : imagesPerLanguage;
  const currentDate = new Date();
  const periodStartDate = new Date(periodStart);
  const periodEndDate = new Date(periodEnd);
  const isTournamentFinished = periodEndDate <= currentDate;
  const isTournamentStarted = currentDate >= periodStartDate;
  const isPromoIncludedInSegments = filteredSegments(userSegments);

  const isTournamentTakePartSectionShown =
    isTournamentPage && currentPromo?.showTakePart;
  const isTournamentTakePartSectionButtonShown = isLoggedIn
    ? !tournamentServiceTournamentInfo?.user?.participant &&
      isTournamentsLoaded &&
      !isTournamentFinished
    : !isTournamentFinished;
  const isTournamentYouAreLabelInShown =
    isLoggedIn &&
    tournamentServiceTournamentInfo?.user?.participant &&
    !tournamentServiceTournamentInfo?.user?.blocked &&
    isTournamentsLoaded;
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

  const promoShortDescriptionItem = isUsePlex
    ? 'description'
    : 'descriptionTranslationKey';
  const promoShortDescription =
    getPromoItemByCurrency(
      settingsPerCurrency,
      currentCurrency,
      language,
      realPageType,
      getImg,
      promoShortDescriptionItem
    ) || defaultDescriptionTranslationKey;

  const promoLongDescriptionItem = isUsePlex
    ? 'descriptionSnippet'
    : 'descriptionSnippetId';
  const promoLongDescription = getPromoItemByCurrency(
    settingsPerCurrency,
    currentCurrency,
    language,
    realPageType,
    getImg,
    promoLongDescriptionItem
  );

  if (!isPromoIncludedInSegments && userInfoLoaded) {
    return <LocalizedRedirect to={`${promotionsPath}/${activePromoType}`} />;
  }

  if (PartnerPromotion) {
    return (
      <PartnerPromotion
        isAvailableForUserView={isAvailableForUserView}
        promoId={promoId}
        currentPromo={currentPromo}
        promotionGoBack={promotionGoBack}
        activePromoType={activePromoType}
        isTournamentYouAreLabelInShown={isTournamentYouAreLabelInShown}
        defaultPromoImage={defaultPromoImage}
        promoImage={promoImage}
        promoShortDescription={promoShortDescription}
        filteredSegments={filteredSegments}
        isTournamentTakePartSectionShown={isTournamentTakePartSectionShown}
        userInfoLoaded={userInfoLoaded}
        isTournamentTakePartSectionButtonShown={
          isTournamentTakePartSectionButtonShown
        }
        promoLink={promoLink}
        promoLongDescription={promoLongDescription}
        isTournamentStarted={isTournamentStarted}
        showYouMayBeInterestedIn={showYouMayBeInterestedIn}
        currentDefaultImageLink={currentDefaultImageLink}
        currentDefaultImageLinkDark={currentDefaultImageLinkDark}
        currentImagesPerLanguage={currentImagesPerLanguage}
        currentCurrency={currentCurrency}
      />
    );
  }

  return isAvailableForUserView ? (
    <Box className={styles.wrapper} direction="column">
      {(titleTranslationKey || promoId || title) && !isNativeApp && (
        <Box margin="m" align="center">
          <Box>
            <Icon
              className={styles.backIcon}
              data-role="promotion-item-back-icon"
              name="icons/general/nav/back"
              color="txt_color_4"
              size="s"
              onClick={promotionGoBack}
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
              isTournamentYouAreLabelInShown={isTournamentYouAreLabelInShown}
              defaultPromoImage={defaultPromoImage}
              promoImage={promoImage ?? ''}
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
        if (item.item === 'shortDescription') {
          return (
            <AText
              className={styles.shortDescription}
              breed="R"
              size={isMobile ? 'xl' : '2xl'}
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
              snippetId={segmentedSnippetId || item.snippetId || ''}
            />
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
                promoData={currentPromo}
                showTimerInsteadPeriod={showTimerInsteadPeriod}
                dateTextColor="txt_color_4"
                dateTextSize="3xl"
                activePromoType={activePromoType}
                isPromoDetailsPage={true}
                isRecentlyPromo={false}
              />
            </Box>
          );
        }
        if (item.item === 'image') {
          const realPageItem = item[realPageType];
          if (realPageItem) {
            const {
              image,
              imageDark,
              imagesPerLanguage: imageItemImagesPerLanguage
            } = realPageItem;

            const imagePerLanguage = imageItemImagesPerLanguage?.find(
              ({ language: imageLang }: { language: string }) =>
                imageLang === language
            );
            const promoImageItemPerLanguage =
              getImg(
                imagePerLanguage?.imageLink,
                imagePerLanguage?.imageLinkDark
              ) || imagePerLanguage?.imageLink;

            const defaultImageItemImage = getImg(image, imageDark);

            return (
              <img
                src={promoImageItemPerLanguage || defaultImageItemImage}
                alt="promoImage"
                data-role="promotion-item-image"
                key={`${item.item}-${index}-image`}
                className={styles.image}
              />
            );
          }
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
                data-role="promotion-take-part-button-wrapper"
              >
                <TournamentTakePartButton
                  tournamentId={currentPromo?.tournamentId ?? 0}
                  loginRedirectTo={promoLink}
                  className={styles.takePartButton}
                  isUpdateLeaderboard={true}
                  size="xl"
                  promoId={promoId}
                  sectionName="tournament"
                />
              </Box>
            );
          }

          if (isTournamentYouAreLabelInShown) {
            return (
              <Box
                direction="column"
                margin="m"
                justify="center"
                align="center"
                key={`${item.item}-${index}-label`}
                data-role="you-are-in-section-wrapper"
              >
                <Box align="center" data-role="you-are-in-section">
                  <Box
                    margin="0 m 0 0"
                    data-role="you-are-in-section-icon-wrapper"
                  >
                    <Icon
                      name="icons/general/state/success"
                      size={isMobile ? 'm' : 'l'}
                      color="state_success"
                      data-role="you-are-in-section-icon"
                    />
                  </Box>
                  <AText
                    breed="BU"
                    size={isMobile ? '2xl' : '3xl'}
                    color="state_success"
                    data-role="you-are-in-section-text"
                  >
                    {t('web.promo.tag.youAreIn')}
                  </AText>
                </Box>
                {isLeaderboardVisible && (
                  <Box
                    margin="s 0 0 0"
                    padding="s"
                    className={styles.youAreInArrowWrapper}
                    onClick={() => {
                      scrollToElement(
                        tournamentLeaderboardRef.current ?? undefined
                      );
                    }}
                    data-role="you-are-in-section-nav-icon-wrapper"
                  >
                    <Icon
                      name="icons/general/nav/expand"
                      size="m"
                      color="state_success"
                      data-role="you-are-in-section-nav-icon"
                    />
                  </Box>
                )}
              </Box>
            );
          }
        }
        if (item.item === 'leaderboard' && isTournamentStarted) {
          return (
            <Box
              key={`${item.item}-${index}`}
              justify="center"
              data-role="leaderboard-section-wrapper"
            >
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
              justify="center"
              key={`${item.item}-${index}-${item.actionLink}`}
              data-role="wrapper-promotion-games-section-wrapper"
            >
              <PromotionGamesSection
                defaultFeed={item.defaultFeed}
                segmentedFeeds={item.segmentedFeeds || []}
                actionLink={item.actionLink || ''}
                serviceUrl={item.serviceUrl || ''}
                promoLink={promoLink}
                defaultFeedCategory={item?.category}
              />
            </Box>
          );
        }

        return null;
      })}
      {showYouMayBeInterestedIn && (
        <SimilarPromotions
          currentPromo={promoId}
          mayBeInterestedIn={mayBeInterestedIn}
        />
      )}
    </Box>
  ) : null;
};

export default Promotion;
