import { useContext, useMemo, useState } from 'react';
import { AText, Box, ProgressBar } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import {
  ResponsiveImage,
  useGetNumberOfDecimalPlaces
} from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { formatNumToAmount } from '@namespace/games';
import { getCountryIdFromCookie } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useGetImage, useThemeComponents } from '@namespace/themes';
import {
  useActiveCurrency,
  useBettingCurrency,
  useIsLoggedIn,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import { PROMO_TYPES } from '../../constants';
import {
  useGetTournamentServiceTournamentInfo,
  usePromotionsStore
} from '../../store';
import { PromoItemWrapperProps, SiteSettings } from '../../store/types';
import {
  getPromoImage,
  getPromoItemByCurrency,
  getTournamentPrizeByCurrency
} from '../../utils';
import DateTime from '../DateTime';
import Tags from '../Tags';
import { TournamentTakePartButton } from '../TournamentTakePartButton';
import { TournamentItemInfoSkeleton } from './TournamentItemInfoSkeleton';
import { useGetCardContentSettings } from './useGetCardContentSettings';

import styles from './index.module.css';

const countryId = getCountryIdFromCookie();

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

export const PromotionsTournamentItem = ({
  promo,
  isNeedLink = false,
  tournamentCardSize = '',
  index,
  activeTag
}: PromoItemWrapperProps) => {
  const isLoggedIn = useIsLoggedIn();
  const [settings]: [SiteSettings] = useContext(SiteSettingsContext);
  const { isPutCurrencyRightTournaments } = useOtherSettings();
  const { userInfoLoaded } = useUserInfoLoaded();
  const isTournamentsLoaded = usePromotionsStore('isTournamentsLoaded');
  const { t, language, c } = useI18n();
  const { realPageType } = useDeviceStore();
  const { push } = useHistory();
  const {
    promoId,
    titleTranslationKey,
    title,
    tournamentId,
    tags,
    defaultImageLink,
    defaultImageLinkDark,
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    settingsPerCurrency = [],
    defaultDescriptionTranslationKey,
    actionLink,
    showTakePart,
    imagesPerLanguage,
    showFrom,
    showLeaderboardAtLobby,
    imageLink,
    imageLinkDark,
    defaultDescription
  } = promo;

  const activeWalletCurrency = useActiveCurrency();
  const bettingCurrency = useBettingCurrency();

  const { tournament } = useGeneralRoutes();
  const { pathname } = useLocation();
  const [isImageLoadError, setIsImageLoadError] = useState(false);
  const getImg = useGetImage();
  const logAmplitude = useLogAmplitude();
  const { user: tournamentUserInfo, leaderboard } =
    useGetTournamentServiceTournamentInfo(tournamentId || '');
  const { qualificationProgress } = tournamentUserInfo || {};
  const { promoTags, siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const currentCurrency =
    bettingCurrency || activeWalletCurrency || defaultCurrency;
  const promoLink = `${tournament}/${promoId}`;
  const isYouAreInTagShown =
    tournamentUserInfo?.participant && !tournamentUserInfo?.blocked;
  const currentDate = new Date();
  const periodStartDate = new Date(periodStart);
  const periodEndDate = new Date(periodEnd);
  const isTournamentStarted = currentDate >= periodStartDate;
  const isTournamentFinished = periodEndDate <= currentDate;
  // tournament info is loading only for logged in user
  const isItemInfoSkeletonShown =
    (isLoggedIn ? !isTournamentsLoaded : false) || !userInfoLoaded;
  const { errorNotification } = useNotifications();
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const { TournamentItem: PartnerTournamentItem } = useThemeComponents();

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

  const defaultTournamentImage = getImg(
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

  const { tournamentPrize, tournamentCurrency } = getTournamentPrizeByCurrency(
    settingsPerCurrency,
    currentCurrency
  );

  const handleClickPromo = () => {
    if (tournamentUserInfo?.blocked) {
      errorNotification(t('web.tournaments.message.blocked'));

      return;
    }

    logAction(LOG_ACTIONS.TOURNAMENT_CLICK, {
      location: countryId,
      tournamentId,
      tournamentName: promoId
    });

    logAmplitude({
      actionName: LOG_ACTIONS.BANNER_OPEN,
      attributes: {
        entry_point: 'promos',
        ...(index && { position: index }),
        banner_name: promoId
      },
      isMatchPath: true
    });
    if (tournamentId) {
      logAmplitude({
        actionName: LOG_ACTIONS.PROMOS_TOURNAMENT_PAGE_OPEN,
        attributes: {
          section_name: 'tournaments',
          tournament_id: tournamentId,
          tournament_name: promoId
        }
      });
    }

    if (!isNeedLink) {
      push(promoLink);
    }
  };

  const formattedTournamentPrize = tournamentPrize
    ? formatNumToAmount({
        num: Number(tournamentPrize),
        showCents: false,
        numberOfDecimalPlaces
      })
    : null;

  const getCardContentSettingsParams = {
    isLoggedIn,
    tournamentUserInfo,
    isTournamentFinished,
    isTournamentStarted,
    showTakePart,
    showLeaderboardAtLobby,
    actionLink
  };

  const {
    isDescriptionShown,
    isTakePartButtonShown,
    isQualificationProgressBarShown,
    isTimerShown,
    isUserBlockedShown
  } = useGetCardContentSettings(getCardContentSettingsParams);

  const prizeRendered = useMemo(
    () =>
      formattedTournamentPrize ? (
        <Box padding="m 0 0 0" data-role="prize-container">
          <Box padding="0 s 0 0" data-role="prize-title-wrapper">
            <AText
              breed="BU"
              size="l"
              color="txt_color_7"
              data-role="prize-title"
            >
              {t('web.tournaments.prize.label')}
              <>:</>
            </AText>
          </Box>
          <Box
            direction={`${
              !isPutCurrencyRightTournaments ? 'row' : 'row-reverse'
            }`}
            data-role="prize-amount-wrapper"
          >
            <AText
              breed="BU"
              size="l"
              color="txt_color_3"
              className={isPutCurrencyRightTournaments && styles.currency}
              data-role="prize-currency"
            >
              {c.formatCurrencySymbol(tournamentCurrency)}
            </AText>
            <AText
              breed="BU"
              size="l"
              color="txt_color_3"
              data-role="prize-amount"
            >
              {formattedTournamentPrize}
            </AText>
          </Box>
        </Box>
      ) : null,
    [
      formattedTournamentPrize,
      isPutCurrencyRightTournaments,
      tournamentCurrency,
      t
    ]
  );

  if (PartnerTournamentItem) {
    return (
      <PartnerTournamentItem
        cardSize={tournamentCardSize}
        promo={promo}
        isYouAreInTagShown={isYouAreInTagShown}
        isImageLoadError={isImageLoadError}
        setIsImageLoadError={setIsImageLoadError}
        defaultTournamentImage={defaultTournamentImage}
        promoImage={promoImage}
        promoTags={promoTags}
        currentCurrency={currentCurrency}
        getCardContentSettingsParams={getCardContentSettingsParams}
        tournamentPrizeOriginal={tournamentPrize}
        formattedTournamentPrize={formattedTournamentPrize}
        tournamentCurrency={tournamentCurrency}
        promoShortDescription={promoShortDescription}
        qualificationProgress={qualificationProgress}
        leaderboard={leaderboard}
        handleClickPromo={handleClickPromo}
        isItemInfoSkeletonShown={isItemInfoSkeletonShown}
        currentDefaultImageLink={currentDefaultImageLink}
        currentDefaultImageLinkDark={currentDefaultImageLinkDark}
        currentImagesPerLanguage={currentImagesPerLanguage}
        realPageType={realPageType}
        link={promoLink}
      />
    );
  }

  return (
    <Box
      className={styles.promotionsItemWrapper}
      align="center"
      onClick={handleClickPromo}
      data-role="tournaments-item"
    >
      <Box
        className={styles.tournamentImageWrapper}
        justify="center"
        data-role="tournament-image-wrapper"
      >
        <Box
          className={styles.tournamentImageOverlay}
          data-role="tournament-image-overlay"
        />
        <ResponsiveImage
          src={
            (isImageLoadError ? defaultTournamentImage : promoImage) ||
            defaultTournamentImage
          }
          className={styles.tournamentImage}
          onError={() => setIsImageLoadError(true)}
          alt="tournament"
          data-role="tournaments-item-image"
          srcSetUnitsType="w"
          sizes="(max-width: 768px) 97w, (max-width: 1280px) 47vw, (max-width: 1350px) calc(90vw - 350px), 875px"
          sizesRange="640-1920"
          fullWidth={true}
        />
      </Box>
      <Box
        className={styles.tournamentInfoWrapper}
        align="center"
        direction="column"
        justify="between"
        data-role="tournament-info-wrapper"
      >
        {isItemInfoSkeletonShown ? (
          <TournamentItemInfoSkeleton />
        ) : (
          <>
            <Box
              direction="column"
              gap="xs"
              align="center"
              data-role="tournament-info-container"
            >
              <Tags
                tags={[...tags, ...(isYouAreInTagShown ? ['youAreIn'] : [])]}
                promoTagsConfig={promoTags ?? []}
                className={styles.tagsWrapper}
                showFrom={showFrom}
                isTournamentParticipant={tournamentUserInfo?.participant}
              />
              <Box justify="center" data-role="tournament-info-title-wrapper">
                <AText
                  className={styles.promoTitle}
                  breed="BU"
                  size="l"
                  color="txt_color_3"
                  data-role="tournaments-item-title"
                  align="center"
                >
                  {isUsePlex
                    ? title || promoId
                    : t(`${titleTranslationKey}`, promoId)}
                </AText>
              </Box>
              {isQualificationProgressBarShown && prizeRendered}
            </Box>
            <Box
              direction="column"
              align="center"
              className={styles.w100}
              data-role="tournament-info-description-wrapper"
            >
              {!isQualificationProgressBarShown && prizeRendered}
              {isDescriptionShown && (
                <Box
                  padding="s 0 0 0"
                  data-role="tournament-info-description-title-wrapper"
                >
                  <AText
                    breed="R"
                    size="m"
                    color="txt_color_3"
                    align="center"
                    className={styles.shortDescription}
                    data-role="tournament-info-description-title"
                  >
                    {t(
                      `${promoShortDescription}`,
                      isUsePlex
                        ? defaultDescription
                        : t(`${defaultDescriptionTranslationKey}`)
                    )}
                  </AText>
                </Box>
              )}
              {isQualificationProgressBarShown && (
                <Box
                  className={styles.qualificationProgressWrapper}
                  direction="column"
                  align="center"
                  data-role="qualification-progress-wrapper"
                >
                  <Box padding="0 0 s 0" data-role="qualification-wrapper">
                    <Box
                      padding="0 xs 0 0"
                      data-role="qualification-title-wrapper"
                    >
                      <AText
                        breed="BU"
                        size="l"
                        color="po_txt_color_3"
                        data-role="qualification-label"
                      >
                        {t('web.tournaments.lobby.qualification')}
                        <>:</>
                      </AText>
                    </Box>
                    <AText
                      breed="BU"
                      size="l"
                      color="po_txt_color_1"
                      data-role="qualification-value"
                    >
                      {qualificationProgress?.qualificationBets}
                      <> /</>
                      {qualificationProgress?.bets}
                    </AText>
                  </Box>
                  {qualificationProgress?.bets ? (
                    <ProgressBar
                      currentValue={
                        qualificationProgress?.qualificationBets || 0
                      }
                      totalValue={qualificationProgress?.bets}
                      progressColor="accent_color_3"
                      containerColor="po_bg_color_1"
                    />
                  ) : null}
                </Box>
              )}
            </Box>
            <Box
              direction="column"
              align="center"
              className={styles.w100}
              data-role="take-part-wrapper"
            >
              {isTakePartButtonShown && (
                <Box
                  padding="m 0 0 0"
                  className={styles.takePartBtnWrapper}
                  data-role="take-part-button-wrapper"
                >
                  <TournamentTakePartButton
                    loginRedirectTo={pathname}
                    tournamentId={Number(tournamentId)}
                    promoId={promoId}
                    activeTag={activeTag}
                  />
                </Box>
              )}
              {isTimerShown && (
                <Box padding="m 0 0 0" data-role="tournament-timer-wrapper">
                  <DateTime
                    promoData={promo}
                    showTimerInsteadPeriod={showTimerInsteadPeriod}
                    dateTextColor="po_txt_color_1"
                    dateTextSize="xl"
                    activePromoType={PROMO_TYPES.tournament}
                    isRecentlyPromo={false}
                    isPromoDetailsPage={false}
                  />
                </Box>
              )}
              {isUserBlockedShown && (
                <Box
                  align="center"
                  data-role="tournament-blocked-wrapper"
                  className={styles.blockedWrapper}
                >
                  <AText
                    breed="BU"
                    size="2xl"
                    color="txt_error"
                    data-role="tournament-blocked-title"
                  >
                    {t('web.tournaments.lobby.blocked')}
                  </AText>
                </Box>
              )}
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};
