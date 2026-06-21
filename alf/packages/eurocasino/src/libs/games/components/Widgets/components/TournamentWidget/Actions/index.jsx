import { Box, Button } from '@alf/uikit';
import { QualificationProgress } from '@namespace/games/src/common/Widgets/Tournament/Actions/QualificationProgress';
import { useLeaderboardRowsWithPrizes } from '@namespace/games/src/common/Widgets/Tournament/useLeaderboardRowsWithPrizes';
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
            isNextButton={false}
            actionType="color1"
            size="xl"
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
          progressColor="po_accent_color_1"
          containerColor="po_txt_color_1"
          textSize="m"
          labelBreed="R"
          labelColor="po_txt_color_3"
          valueColor="po_txt_color_1"
          valueBreed="R"
        />
      )}

      {cardContentSettings.isLeaderboardShown && (
        <Box className={styles.leaderboardWrapper}>
          <ShortLeaderBoard
            leaderboard={leaderboardRows}
            isWithoutPoints={false}
            userPlaceSize="m"
          />
        </Box>
      )}

      {cardContentSettings.isTakePartButtonShown && (
        <Box className={styles.takePartBtnWrapper}>
          <TournamentTakePartButton
            className={styles.takePartBtn}
            loginRedirectTo={promoLink}
            tournamentId={tournamentId}
            isNextButton={false}
            size="xl"
            buttonColor="color1"
          />
        </Box>
      )}
    </>
  );
};
