import { Box } from '@alf/uikit';
import { useGetPromotionTournamentWidgetData } from '@namespace/games';
import { TournamentHeader } from '@namespace/games/src/common/Widgets/Tournament/Header';
import { TournamentWidgetShell } from '@namespace/games/src/common/Widgets/Tournament/TournamentWidgetShell';
import { useTournamentWidgetData } from '@namespace/games/src/common/Widgets/Tournament/useTournamentWidgetData';
import DateTime from '../../../../../../common/DateTime';
import { TournamentActions } from './Actions';

import styles from './index.module.css';

export const TournamentWidget = (props) => {
  const { config } = props;
  const { widgetsList = [] } = config;
  useGetPromotionTournamentWidgetData(widgetsList);

  const tournamentData = useTournamentWidgetData(props, widgetsList);

  const {
    titleTranslationKey,
    formattedTournamentPrize,
    tournamentCurrency,
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    isLoggedInUser,
    isTournamentsLoaded,
    cardContentSettings,
    promoLink,
    qualificationProgress,
    leaderboard,
    leaderboardPrizes,
    tournamentId
  } = tournamentData;

  return (
    <TournamentWidgetShell
      classNames={{
        wrapper: styles.wrapper,
        bg: styles.bg
      }}
      tournamentData={tournamentData}
    >
      <TournamentHeader
        titleTranslationKey={titleTranslationKey}
        formattedTournamentPrize={formattedTournamentPrize}
        tournamentCurrency={tournamentCurrency}
        className={styles.tournamentTitle}
        classNames={{
          prizeSize: styles.prizeSize,
          titleSize: 'm',
          title: styles.title
        }}
        titleColor="txt_color_1"
        prizeColor="accent_color_2"
        promoLink={promoLink}
        isShowInfoIcon={true}
      />

      <Box direction="column" className={styles.timerWrapper} align="center">
        <DateTime
          isWithExtraSpace={true}
          isFinishBtnWithBackground={true}
          showTimerInsteadPeriod={showTimerInsteadPeriod}
          periodStart={periodStart}
          periodEnd={periodEnd}
          isPromoItem={true}
          finishedTextColor="state_info"
          dateTextColor="po_txt_color_2"
          dateTextSize="2xl"
          isColumnDirection={true}
          isShowTimerTitle={true}
          isWidget={true}
        />
      </Box>

      {(!isLoggedInUser || isTournamentsLoaded) && (
        <TournamentActions
          cardContentSettings={cardContentSettings}
          promoLink={promoLink}
          qualificationProgress={qualificationProgress}
          leaderboard={leaderboard}
          leaderboardPrizes={leaderboardPrizes}
          tournamentId={tournamentId}
        />
      )}
    </TournamentWidgetShell>
  );
};
