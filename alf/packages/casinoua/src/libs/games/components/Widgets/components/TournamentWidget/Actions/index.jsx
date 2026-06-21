import { Box, Button } from '@alf/uikit';
import {
  QualificationProgress,
  useLeaderboardRowsWithPrizes
} from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { TournamentTakePartButton } from '@namespace/promotions';
import { ShortLeaderBoard } from '../../../../../../../common/ShortLeaderBoard';

import styles from './index.module.css';

export const TournamentActions = ({
  cardContentSettings,
  promoLink,
  qualificationProgress,
  leaderboard,
  tournamentId,
  leaderboardPrizes
}) => {
  const { t } = useI18n();

  const leaderboardRows = useLeaderboardRowsWithPrizes(
    leaderboard,
    leaderboardPrizes
  );

  return (
    <>
      {cardContentSettings.isUpcomingTournament && (
        <Box className={styles.takePartBtnWrapper}>
          <Button
            component={LocalizedLink}
            to={promoLink}
            className={styles.button}
            isNextButton={true}
            actionType="color1"
            size="l"
          >
            {t('web.games.widget.tournament.details')}
          </Button>
        </Box>
      )}
      {cardContentSettings.isQualificationProgressBarShown && (
        <QualificationProgress
          progress={qualificationProgress}
          classNames={{
            qualificationProgressWrapper: styles.qualificationProgressWrapper
          }}
          progressColor="accent_color_5"
          containerColor="bg_color_5"
          textSize="m"
          textColor="txt_color_2"
          valueColor="txt_color_1"
        />
      )}

      {cardContentSettings.isLeaderboardShown && (
        <Box className={styles.leaderboardWrapper}>
          <ShortLeaderBoard
            leaderboard={leaderboardRows}
            isWithoutPoints={true}
            userPlaceSize="l"
            classNames={{
              leaderboardPlaceYou: styles.leaderboardPlaceYou
            }}
          />
        </Box>
      )}

      {cardContentSettings.isTakePartButtonShown && (
        <Box className={styles.takePartBtnWrapper}>
          <TournamentTakePartButton
            loginRedirectTo={promoLink}
            tournamentId={tournamentId}
            isNextButton={true}
            size="l"
            actionType="color1"
          />
        </Box>
      )}
    </>
  );
};
