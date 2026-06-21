import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, ProgressBar } from '@alf/uikit';
import { useScreenSize } from '@namespace/device';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import {
  getLeaderboardPlaceToPrizeMap,
  getPromoImage,
  PROMOTION_ITEM_TYPE_TO_PROMO_TYPE,
  TournamentTakePartButton
} from '@namespace/promotions';
import { useHistory } from '@namespace/router';
import DateTime from '../components/DateTime';
import { ShortLeaderBoard } from '../components/ShortLeaderBoard';
import Tags from '../components/Tags';
import { useGetCardContentSettings } from '../utils/useGetCardContentSettings';
import { useGetPromoImageByTheme } from '../utils/useGetPromoImageByTheme';
import { TournamentItemInfoSkeleton } from './TournamentItemInfoSkeleton';

import styles from './index.module.css';

export const TournamentFullWidthCard = ({
  promo = {},
  isYouAreInTagShown,
  setIsImageLoadError,
  isImageLoadError,
  promoTags,
  tournamentCurrency,
  formattedTournamentPrize,
  getCardContentSettingsParams,
  promoShortDescription,
  qualificationProgress,
  leaderboard,
  handleClickPromo,
  isItemInfoSkeletonShown,
  currentDefaultImageLink,
  currentDefaultImageLinkDark,
  currentImagesPerLanguage,
  realPageType,
  link
}) => {
  const { language, t } = useI18n();
  const {
    promoId,
    titleTranslationKey,
    tournamentId,
    leaderboardPrizes = [],
    type,
    tags,
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    showFrom,
    actionLink,
    settingsPerCurrency = []
  } = promo;
  const { pathname } = useLocation();
  const { push } = useHistory();
  const {
    isDescriptionShown,
    isTakePartButtonShown,
    isQualificationProgressBarShown,
    isTimerShown,
    isUserBlockedShown,
    isLeaderboardShown,
    isPlayButtonShown
  } = useGetCardContentSettings({
    ...getCardContentSettingsParams,
    leaderboard
  });

  const { isTournamentFinished } = getCardContentSettingsParams;
  const screenSize = useScreenSize(true);

  const isNeedWideImage = screenSize >= 1280;

  const placeToPrizeMap = useMemo(
    () => getLeaderboardPlaceToPrizeMap(leaderboardPrizes),
    [leaderboardPrizes]
  );

  const getPromoImageByTheme = useGetPromoImageByTheme({ isNeedWideImage });

  const handlePlayButtonClick = (event) => {
    event.preventDefault();
    event.stopPropagation();

    push(actionLink);
  };

  const defaultTournamentImage = getPromoImageByTheme(
    currentDefaultImageLink,
    currentDefaultImageLinkDark
  );

  const promoImage = getPromoImage(
    settingsPerCurrency,
    currentImagesPerLanguage,
    language,
    realPageType,
    tournamentCurrency,
    getPromoImageByTheme
  );

  const leaderboardRows = useMemo(
    () =>
      leaderboard?.map((leaderboardItem) => ({
        ...leaderboardItem,
        prize: placeToPrizeMap[leaderboardItem.place]
      })),
    [leaderboard, placeToPrizeMap]
  );

  return (
    <Box
      component={!isUserBlockedShown ? LocalizedLink : 'div'}
      className={styles.promotionsItemWrapper}
      align="center"
      onClick={handleClickPromo}
      to={!isUserBlockedShown ? link : undefined}
      data-role="tournaments-item"
    >
      <Box className={styles.tournamentImageWrapper} justify="center">
        <Box className={styles.tournamentImageOverlay} />
        <img
          src={
            (isImageLoadError ? defaultTournamentImage : promoImage) ||
            defaultTournamentImage
          }
          className={styles.tournamentImage}
          onError={() => setIsImageLoadError(true)}
          alt="tournament"
          data-role="tournaments-item-image"
        />
        <Tags
          showFrom={showFrom}
          promoTagsConfig={promoTags}
          className={styles.tournamentImageTags}
          tags={isYouAreInTagShown ? [...tags, 'youAreIn'] : tags}
          isTournamentParticipant={isYouAreInTagShown}
        />
        <Box
          className={styles.tournamentImagePrizeAndTimer}
          justify="between"
          align="end"
        >
          <Box direction="column">
            {formattedTournamentPrize && (
              <>
                <AText breed="R" size="s" color="txt_color_1">
                  {t('web.tournaments.prize.label')}
                </AText>
                <Box gap="s">
                  <AText
                    className={styles.tournamentImagePrizeTxt}
                    breed="BU"
                    color="accent_color_2"
                  >
                    {formattedTournamentPrize}
                  </AText>
                  <AText
                    className={styles.tournamentImagePrizeTxt}
                    breed="BU"
                    size="3xl"
                    color="accent_color_2"
                  >
                    {tournamentCurrency}
                  </AText>
                </Box>
              </>
            )}
          </Box>
          {isTimerShown && (
            <Box padding="m 0 0 0">
              <DateTime
                showTimerInsteadPeriod={showTimerInsteadPeriod}
                periodStart={periodStart}
                periodEnd={periodEnd}
                isPromoItem={true}
                dateTextColor="po_txt_color_1"
                dateTextSize="2xl"
                className={styles.dateTimeWrapper}
                isColumnDirection={true}
                activePromoType={PROMOTION_ITEM_TYPE_TO_PROMO_TYPE[type]}
                finishedTextColor="state_info"
                isHideWhenFinished={true}
              />
            </Box>
          )}
        </Box>
      </Box>
      <Box
        className={clsx([
          styles.tournamentInfoWrapper,
          isLeaderboardShown && styles.tournamentInfoWrapperLeaderboard
        ])}
        align="center"
        direction="column"
      >
        {isItemInfoSkeletonShown ? (
          <TournamentItemInfoSkeleton />
        ) : (
          <>
            <Box
              className={styles.tournamentTitleDescriptionWrapper}
              direction="column"
              align="start"
            >
              <Box
                align="center"
                direction="column"
                className={styles.tournamentItemTitlePrize}
              >
                <Box justify="center">
                  <AText
                    className={styles.promoTitle}
                    breed="BU"
                    size="m"
                    color="txt_color_1"
                    data-role="tournaments-item-title"
                    align="center"
                  >
                    {t(`${titleTranslationKey}`, promoId)}
                  </AText>
                </Box>
              </Box>
              {isDescriptionShown && (
                <Box padding="0 0 s">
                  <AText
                    breed="R"
                    size="m"
                    color="txt_color_1"
                    align="left"
                    className={styles.shortDescription}
                  >
                    {t(promoShortDescription)}
                  </AText>
                </Box>
              )}
            </Box>
            {isLeaderboardShown && (
              <Box padding="m 0 0 0" className={styles.leaderboardWrapper}>
                <ShortLeaderBoard leaderboard={leaderboardRows} />
              </Box>
            )}
            {isQualificationProgressBarShown && (
              <Box
                className={styles.qualificationProgressWrapper}
                direction="column"
                align="start"
              >
                <Box padding="0 0 s 0" gap="xs">
                  <AText breed="R" size="m" color="po_txt_color_3">
                    {t('web.tournaments.lobby.qualification')}
                    <>:</>
                  </AText>
                  <AText
                    breed="R"
                    size="m"
                    color="po_txt_color_1"
                    direction="ltr"
                  >
                    <span className={styles.outputText}>
                      {qualificationProgress?.qualificationBets} /{' '}
                      {qualificationProgress?.bets}
                    </span>
                  </AText>
                </Box>
                <ProgressBar
                  classNames={{
                    progressBarContainerClassName:
                      styles.progressBarContainerClassName
                  }}
                  currentValue={qualificationProgress?.qualificationBets}
                  totalValue={qualificationProgress?.bets}
                  progressColor="accent_color_2"
                  containerColor="po_bg_color_2"
                />
              </Box>
            )}
            {isTakePartButtonShown && (
              <Box className={styles.takePartBtnWrapper}>
                <TournamentTakePartButton
                  loginRedirectTo={pathname}
                  tournamentId={tournamentId}
                  promoId={promoId}
                  isNextButton={true}
                  size="m"
                />
              </Box>
            )}
            {isPlayButtonShown && (
              <Box className={styles.takePartBtnWrapper}>
                <Button
                  intent="secondary"
                  size="m"
                  actionType="color1"
                  fullWidth={true}
                  onClick={handlePlayButtonClick}
                  data-role="tournaments-item-play-btn"
                >
                  {t('web.tournaments.button.play')}
                </Button>
              </Box>
            )}
            {isTournamentFinished && !isUserBlockedShown && (
              <Box
                className={clsx([styles.finished])}
                padding="m 0 0 0"
                align="center"
              >
                <AText breed="RU" size="3xl" color="state_info">
                  {t('web.promo.timer.finished')}
                </AText>
              </Box>
            )}
            {isUserBlockedShown && (
              <Box padding="m 0 0 0" align="center">
                <AText breed="RU" size="3xl" color="state_error">
                  {t('web.tournaments.lobby.blocked')}
                </AText>
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};
