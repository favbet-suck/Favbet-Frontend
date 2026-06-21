import { Fragment } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT } from '@namespace/promotions';
import { useUserStore } from '@namespace/user/src/store';
import { useTournamentPrizeByCurrency } from '../../../hooks/useTournamentPrizeByCurrency';
import { LeaderboardGridRow } from '../LeaderboardGridRow';

import styles from './index.module.css';

export const TournamentLeaderboardTable = ({
  leaderboardRows,
  isQualificationProgressShown,
  qualificationProgress,
  settingsPerCurrency
}) => {
  const { t } = useI18n();

  const userId = useUserStore('id');

  const { tournamentCurrency } =
    useTournamentPrizeByCurrency(settingsPerCurrency);

  return (
    <Box className={styles.leaderboard} direction="column" justify="center">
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
            {tournamentCurrency ? `, ${tournamentCurrency}` : ''}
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
              <Box align="center" gap="xs">
                <AText breed="B" size="l" color="txt_color_1">
                  {t('web.tournaments.leaderboard.qualification')}
                  <>:</>
                </AText>
                <AText
                  breed="B"
                  size="l"
                  color="txt_color_1"
                  className={styles.qualification}
                >
                  <span className={styles.outputText}>
                    {qualificationProgress?.qualificationBets} /{' '}
                    {qualificationProgress?.bets}
                  </span>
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
  );
};
