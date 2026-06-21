import { useMemo } from 'react';
import clsx from 'clsx';
import { isNaN } from 'lodash-es';
import { AText, Box, Button, ProgressBar } from '@alf/uikit';
import { OPTIMOVE_EVENTS } from '@namespace/analytics';
import { useScreenSize } from '@namespace/device';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import {
  getLeaderboardPlaceToPrizeMap,
  getPromoImage,
  PROMOTION_ITEM_TYPES,
  TournamentTakePartButton
} from '@namespace/promotions';
import { useHistory } from '@namespace/router';
import DateTime from '../components/DateTime';
import { ShortLeaderBoard } from '../components/ShortLeaderBoard';
import Tags from '../components/Tags';
import { useGetCardContentSettings } from '../utils/useGetCardContentSettings';
import { useGetPromoImageByTheme } from '../utils/useGetPromoImageByTheme';
import { useLogPromoOptimove } from '../utils/useLogPromoOptimove';
import { TournamentItemInfoSkeleton } from './TournamentItemInfoSkeleton';

import styles from './index.module.css';

export const TournamentFullWidthCard = ({
  promo = {},
  isYouAreInTagShown,
  setIsImageLoadError,
  isImageLoadError,
  promoTags,
  tournamentCurrency,
  tournamentPrizeOriginal,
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

  const { push } = useHistory();

  const { isTournamentFinished } = getCardContentSettingsParams;
  const screenSize = useScreenSize(true);

  const isNeedWideImage = screenSize >= 1280;

  const formattedPrizeNaN =
    // remove spaces from formatted value (e.g. '300 000'), convert it to number and check if it is NaN
    formattedTournamentPrize
      ? isNaN(Number(formattedTournamentPrize.replace(/\s/g, '')))
      : false;

  const preparedTournamentPrize = formattedPrizeNaN
    ? tournamentPrizeOriginal
    : formattedTournamentPrize;

  const placeToPrizeMap = useMemo(
    () => getLeaderboardPlaceToPrizeMap(leaderboardPrizes),
    [leaderboardPrizes]
  );

  const getPromoImageByTheme = useGetPromoImageByTheme({ isNeedWideImage });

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

  const onOptimoveLog = useLogPromoOptimove({
    eventName: OPTIMOVE_EVENTS.TOURNAMENT_TAKE_PART,
    promoId
  });

  const onSuccess = () => {
    push(actionLink);
  };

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
          tags={[...tags, ...(isYouAreInTagShown ? ['youAreIn'] : [])]}
          promoTagsConfig={promoTags}
          showFrom={showFrom}
          isTournamentParticipant={isYouAreInTagShown}
          className={styles.tags}
        />
        <Box
          className={styles.tournamentImagePrizeAndTimer}
          justify="between"
          align="end"
        >
          <Box direction="column">
            {preparedTournamentPrize && (
              <>
                <AText breed="R" size="s" color="txt_color_1">
                  {t('web.tournaments.prize.label')}
                </AText>
                <Box gap="s">
                  <AText
                    className={styles.tournamentImagePrizeTxt}
                    breed="BU"
                    size="3xl"
                    color="accent_color_2"
                  >
                    {preparedTournamentPrize}
                  </AText>
                  {!formattedPrizeNaN && (
                    <AText
                      className={styles.tournamentImagePrizeTxt}
                      breed="BU"
                      size="3xl"
                      color="accent_color_2"
                    >
                      {tournamentCurrency}
                    </AText>
                  )}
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
                activePromoType={PROMOTION_ITEM_TYPES[type]}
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
                <Box padding="s 0">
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
                <Box padding="0 0 s 0">
                  <Box padding="0 xs 0 0">
                    <AText breed="R" size="m" color="po_txt_color_3">
                      {t('web.tournaments.lobby.qualification')}
                      <>:</>
                    </AText>
                  </Box>
                  <AText breed="R" size="m" color="po_txt_color_1">
                    {qualificationProgress?.qualificationBets}
                    <> / </>
                    {qualificationProgress?.bets}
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
              <Box padding="m 0 0 0" className={styles.takePartBtnWrapper}>
                <TournamentTakePartButton
                  loginRedirectTo={pathname}
                  tournamentId={tournamentId}
                  promoId={promoId}
                  isNextButton={true}
                  onClick={onOptimoveLog}
                  onSuccess={onSuccess}
                  size="l"
                  actionType="color1"
                />
              </Box>
            )}
            {isPlayButtonShown && (
              <Box padding="m 0 0 0" className={styles.takePartBtnWrapper}>
                <Button
                  component={LocalizedLink}
                  to={actionLink}
                  intent="secondary"
                  size="l"
                  actionType="color1"
                  fullWidth={true}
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
