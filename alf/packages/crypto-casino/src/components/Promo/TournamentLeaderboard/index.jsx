import { forwardRef, Fragment, useEffect, useMemo } from 'react';
import { isEmpty, noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  getLeaderboardPlaceToPrizeMap,
  TournamentTakePartButton,
  useGetTournamentServiceTournamentInfo,
  usePromotionsStore,
  useSubscribeToTournamentLeaderboard
} from '@namespace/promotions';
import { useTournamentsLeaderboardsStore } from '@namespace/promotions/src/tournamentsLeaderboardsStore';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import { TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT } from '../constants';
import { LeaderboardGridRow } from './LeaderboardGridRow';

import styles from './index.module.css';

export const TournamentLeaderboard = forwardRef(
  ({ promo = {}, promoLink, onLeaderboardVisibleChange = noop }, ref) => {
    const { t } = useI18n();
    const { tournamentsLeaderboards } = useTournamentsLeaderboardsStore([
      'tournamentsLeaderboards'
    ]);
    const isTournamentsLoaded = usePromotionsStore('isTournamentsLoaded');
    const userId = useUserStore('id');
    const isLoggedIn = useIsLoggedIn();
    const {
      promoId,
      tournamentId,
      leaderboardPrizes = [],
      periodEnd,
      showTakePart
    } = promo;
    const currentDate = new Date();
    const periodEndDate = new Date(periodEnd);
    const isTournamentFinished = periodEndDate <= currentDate;
    const tournamentServiceTournamentInfo =
      useGetTournamentServiceTournamentInfo(tournamentId);
    const { participant } = tournamentServiceTournamentInfo?.user || {};
    const {
      leaderboard = [],
      qualificationProgress,
      qualified
    } = tournamentsLeaderboards[tournamentId] || {};

    const placeToPrizeMap = useMemo(
      () => getLeaderboardPlaceToPrizeMap(leaderboardPrizes),
      [leaderboardPrizes]
    );
    // TODO: somehow reuse isTakePartButtonShown / isQualificationProgressShown logic from tournament card
    const isTakePartButtonShown =
      showTakePart &&
      !isTournamentFinished &&
      (!isLoggedIn || (isLoggedIn && !participant && isTournamentsLoaded));
    const isQualificationProgressShown = participant && !qualified;

    const leaderboardRows = useMemo(
      () =>
        leaderboard.map((leaderboardItem) => ({
          ...leaderboardItem,
          prize: placeToPrizeMap[leaderboardItem.place]
        })),
      [leaderboard, placeToPrizeMap]
    );
    const isLeaderboardHidden =
      isEmpty(leaderboardRows) && !isQualificationProgressShown;

    useEffect(() => {
      onLeaderboardVisibleChange(!isLeaderboardHidden);
    }, [isLeaderboardHidden, onLeaderboardVisibleChange]);

    useSubscribeToTournamentLeaderboard({ tournamentId, isTournamentFinished });

    if (isLeaderboardHidden) {
      return null;
    }

    return (
      <Box className={styles.wrapper} direction="column" ref={ref}>
        <Box
          className={styles.leaderboardContainer}
          gap="ms"
          direction="column"
        >
          <Box
            className={styles.sectionTitleWrapper}
            align="center"
            data-role="promotion-item-title"
          >
            <AText
              breed="RU"
              color="txt_color_1"
              className={styles.sectionTitle}
            >
              {t('web.tournaments.leaderboard.title')}
            </AText>
          </Box>

          <Box
            className={styles.sectionContent}
            justify="center"
            align="center"
            direction="column"
          >
            <Box
              className={styles.leaderboard}
              direction="column"
              justify="center"
            >
              <Box className={styles.leaderboardHeader}>
                <Box align="center" justify="center">
                  <AText className={styles.leaderboardHeaderItemText} breed="B">
                    {t('web.tournaments.leaderboard.place')}
                  </AText>
                </Box>
                <Box align="center" justify="center">
                  <AText className={styles.leaderboardHeaderItemText} breed="B">
                    {t('web.tournaments.leaderboard.user')}
                  </AText>
                </Box>
                <Box align="center" justify="center">
                  <AText className={styles.leaderboardHeaderItemText} breed="B">
                    {t('web.tournaments.leaderboard.points')}
                  </AText>
                </Box>
                <Box align="center" justify="center">
                  <AText className={styles.leaderboardHeaderItemText} breed="B">
                    {t('web.tournaments.leaderboard.prize')}
                  </AText>
                </Box>
              </Box>

              <Box className={styles.leaderboardGrid}>
                {leaderboardRows.map((leaderboardRow, index) => {
                  const isUserPlace = leaderboardRow.userId === userId;
                  return (
                    <Fragment key={`user-${leaderboardRow.userId}-info`}>
                      {index === TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT && (
                        <Box
                          padding="s 0 s 0"
                          direction="column"
                          align="center"
                          className={styles.qualificationProgressWrapper}
                        >
                          <Box align="center">
                            <Box padding="0 s 0 0">
                              <AText breed="B" size="l" color="txt_color_1">
                                {t('web.tournaments.leaderboard.yourresults')}
                                <>:</>
                              </AText>
                            </Box>
                          </Box>
                        </Box>
                      )}

                      <LeaderboardGridRow
                        {...leaderboardRow}
                        isUserPlace={isUserPlace}
                        index={index}
                      />
                    </Fragment>
                  );
                })}
                {isQualificationProgressShown && (
                  <>
                    <Box
                      padding="s 0 s 0"
                      direction="column"
                      align="center"
                      className={styles.qualificationProgressWrapper}
                    >
                      <Box align="center">
                        <Box padding="0 xs 0 0">
                          <AText breed="B" size="l" color="txt_color_1">
                            {t('web.tournaments.leaderboard.qualification')}
                            <>:</>
                          </AText>
                        </Box>
                        <AText
                          breed="B"
                          size="l"
                          color="txt_color_1"
                          className={styles.qualification}
                        >
                          {qualificationProgress?.qualificationBets}
                          <> / </>
                          {qualificationProgress?.bets}
                        </AText>
                      </Box>
                    </Box>

                    <LeaderboardGridRow
                      place="-"
                      points={qualificationProgress?.potentialPoints}
                      isQualificationProgress={true}
                      isUserPlace={true}
                    />
                  </>
                )}
              </Box>
              {isQualificationProgressShown && (
                <Box padding="ms 0 0 0">
                  <AText breed="R" size="xl" color="txt_color_7">
                    {`* ${t('web.tournaments.leaderboard.potentialpoints')}`}
                  </AText>
                </Box>
              )}
            </Box>
          </Box>
        </Box>

        {isTakePartButtonShown && (
          <Box className={styles.takePartButtonWrapper} justify="center">
            <TournamentTakePartButton
              tournamentId={tournamentId}
              promoId={promoId}
              loginRedirectTo={promoLink}
              className={styles.takePartButton}
              isUpdateLeaderboard={true}
              actionType="color1"
              intent="primary"
              isNextButton={true}
              size="l"
            />
          </Box>
        )}
      </Box>
    );
  }
);
