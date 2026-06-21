import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, ProgressBar } from '@alf/uikit';
import { ResponsiveImage } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import {
  getLeaderboardPlaceToPrizeMap,
  PROMOTION_ITEM_TYPES,
  TournamentTakePartButton
} from '@namespace/promotions';
import DateTime from '../../../common/DateTime';
import { ShortLeaderBoard } from '../../../common/ShortLeaderBoard';
import { useGetCardContentSettings } from '../../../common/utils/useGetCardContentSettings';
import Tags from '../components/Tags';

import styles from './index.module.css';

export const TournamentFullWidthCard = ({
  promo = {},
  isYouAreInTagShown,
  setIsImageLoadError,
  isImageLoadError,
  defaultTournamentImage,
  promoImage,
  promoTags,
  formattedTournamentPrize,
  tournamentCurrency,
  getCardContentSettingsParams,
  promoShortDescription,
  qualificationProgress,
  leaderboard,
  handleClickPromo
}) => {
  const [isTimerFinished, setIsTimerFinished] = useState(false);

  const { t, c } = useI18n();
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
    showFrom
  } = promo;
  const { pathname } = useLocation();

  const {
    isDescriptionShown,
    isTakePartButtonShown,
    isQualificationProgressBarShown,
    isTimerShown,
    isUserBlockedShown,
    isLeaderboardShown
  } = useGetCardContentSettings({
    ...getCardContentSettingsParams,
    leaderboard
  });

  const placeToPrizeMap = useMemo(
    () => getLeaderboardPlaceToPrizeMap(leaderboardPrizes),
    [leaderboardPrizes]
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
      className={styles.promotionsItemWrapper}
      align="center"
      onClick={handleClickPromo}
      data-role="tournaments-item"
    >
      <Box className={styles.tournamentImageWrapper} justify="center">
        <Box className={styles.tournamentImageOverlay} />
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
          sizes="(max-width: 768px) 97vw, (max-width: 1280px) 47vw, (max-width: 1440px) calc(100vw - 430px), 960px"
          sizesRange="640-1920"
          fullWidth={true}
        />
        <Tags
          tags={[...tags, ...(isYouAreInTagShown ? ['youAreIn'] : [])]}
          promoTagsConfig={promoTags}
          showFrom={showFrom}
          isTournamentParticipant={isYouAreInTagShown}
        />
      </Box>
      <Box
        className={clsx([
          styles.tournamentInfoWrapper,
          isLeaderboardShown && styles.tournamentInfoWrapperLeaderboard
        ])}
        align="center"
        direction="column"
      >
        <Box direction="column" align="center">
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
            {formattedTournamentPrize && (
              <Box padding="s 0 0" direction="column" align="center">
                <AText
                  breed="R"
                  size="s"
                  color="txt_color_1"
                  overflow="ellipsis"
                >
                  {t('web.tournaments.prize.label')}
                </AText>
                <AText breed="BU" size="xl" color="accent_color_2">
                  {formattedTournamentPrize}{' '}
                  {c.formatCurrencySymbol(tournamentCurrency)}
                </AText>
              </Box>
            )}
          </Box>
          {isDescriptionShown && (
            <Box padding="s 0 0 0">
              <AText
                breed="R"
                size="m"
                color="txt_color_1"
                align="center"
                className={styles.shortDescription}
              >
                {t(promoShortDescription)}
              </AText>
            </Box>
          )}
        </Box>
        {isTimerShown && (
          <Box
            padding="s 0 0 0"
            className={clsx({
              [styles.expiredTimer]: isTimerFinished
            })}
          >
            <DateTime
              showTimerInsteadPeriod={showTimerInsteadPeriod}
              periodStart={periodStart}
              periodEnd={periodEnd}
              isPromoItem={true}
              dateTextColor="po_txt_color_2"
              dateTextSize="l"
              className={styles.dateTimeWrapper}
              isColumnDirection={true}
              activePromoType={PROMOTION_ITEM_TYPES[type]}
              finishedTextColor="state_info"
              onStatusChange={setIsTimerFinished}
              isWithExtraSpace={true}
              isShowTimerTitle={true}
            />
          </Box>
        )}
        {isLeaderboardShown && (
          <Box padding="s 0 0 0" className={styles.leaderboardWrapper}>
            <ShortLeaderBoard leaderboard={leaderboardRows} />
          </Box>
        )}
        {isQualificationProgressBarShown && (
          <Box
            className={styles.qualificationProgressWrapper}
            direction="column"
            align="center"
          >
            <Box padding="0 0 s 0">
              <Box padding="0 xs 0 0">
                <AText breed="R" size="m" color="txt_color_3">
                  {t('web.tournaments.lobby.qualification')}
                  <>:</>
                </AText>
              </Box>
              <AText breed="R" size="m" color="txt_color_1">
                {qualificationProgress?.qualificationBets}
                <> /</>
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
              progressColor="po_accent_color_1"
              containerColor="po_txt_color_1"
            />
          </Box>
        )}
        {isTakePartButtonShown && (
          <Box padding="s 0 0 0" className={styles.takePartBtnWrapper}>
            <TournamentTakePartButton
              loginRedirectTo={pathname}
              tournamentId={tournamentId}
              buttonColor="color1"
              size="l"
              className={styles.takePartButton}
            />
          </Box>
        )}
        {isUserBlockedShown && (
          <Box
            padding="s 0 0 0"
            align="center"
            className={styles.blockedWrapper}
          >
            <AText breed="RU" size="3xl" color="state_error">
              {t('web.tournaments.lobby.blocked')}
            </AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};
