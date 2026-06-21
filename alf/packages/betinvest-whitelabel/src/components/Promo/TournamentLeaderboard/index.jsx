import { forwardRef, useEffect, useMemo } from 'react';
import { isEmpty, noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  getLeaderboardPlaceToPrizeMap,
  useGetTournamentServiceTournamentInfo,
  useSubscribeToTournamentLeaderboard
} from '@namespace/promotions';
import { useTournamentsLeaderboardsStore } from '@namespace/promotions/src/tournamentsLeaderboardsStore';
import { TournamentLeaderboardTable } from './components/LeaderboardTable';

import styles from './index.module.css';

export const TournamentLeaderboard = forwardRef(
  (
    { promo = {}, onLeaderboardVisibleChange = noop, settingsPerCurrency },
    ref
  ) => {
    const { t } = useI18n();
    const { tournamentsLeaderboards } = useTournamentsLeaderboardsStore([
      'tournamentsLeaderboards'
    ]);
    const { tournamentId, leaderboardPrizes = [], periodEnd } = promo;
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
        <Box gap="ms" direction="column">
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
            <TournamentLeaderboardTable
              leaderboardRows={leaderboardRows}
              settingsPerCurrency={settingsPerCurrency}
              isQualificationProgressShown={isQualificationProgressShown}
              qualificationProgress={qualificationProgress}
            />
          </Box>
        </Box>
      </Box>
    );
  }
);
