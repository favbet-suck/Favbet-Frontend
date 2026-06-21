import { Box } from '@alf/uikit';
import {
  GamesCarousel,
  TournamentActions,
  TournamentHeader,
  TournamentWidgetShell,
  useGetPromotionTournamentWidgetData,
  useTournamentWidgetData
} from '@namespace/games';
import DateTime from '../../../../../../common/DateTime';
import { GamesCarouselItem } from './GamesCarouselItem';

import styles from './index.module.css';

export const TournamentWidget = (props) => {
  const { config } = props;
  const { widgetsList = [], casinoType } = config;
  useGetPromotionTournamentWidgetData(widgetsList);

  const tournamentData = useTournamentWidgetData(props, widgetsList);

  const {
    titleTranslationKey,
    formattedTournamentPrize,
    tournamentCurrency,
    games = [],
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    isLoggedIn,
    isTournamentsLoaded,
    cardContentSettings,
    promoLink,
    qualificationProgress,
    leaderboard,
    leaderboardPrizes,
    tournamentId,
    delay,
    promoId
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
          title: styles.title
        }}
        titleColor="txt_color_1"
        prizeColor="accent_color_4"
      />

      <Box direction="column" align="center">
        <DateTime
          isWithExtraSpace={true}
          isFinishBtnWithBackground={true}
          showTimerInsteadPeriod={showTimerInsteadPeriod}
          periodStart={periodStart}
          periodEnd={periodEnd}
          isPromoItem={true}
          finishedTextColor="po_txt_color_2"
          dateTextColor="po_txt_color_2"
          dateTextSize="2xl"
          isColumnDirection={true}
        />
      </Box>

      <GamesCarousel
        classNames={{
          wrapperCarousel: styles.wrapperCarousel,
          carousel: styles.carousel
        }}
        delay={delay}
      >
        {games.map((game) => (
          <GamesCarouselItem
            key={game.gameId}
            game={game}
            casinoType={casinoType}
          />
        ))}
      </GamesCarousel>

      {(!isLoggedIn || isTournamentsLoaded) && (
        <TournamentActions
          cardContentSettings={cardContentSettings}
          promoLink={promoLink}
          qualificationProgress={qualificationProgress}
          leaderboard={leaderboard}
          leaderboardPrizes={leaderboardPrizes}
          tournamentId={tournamentId}
          promoId={promoId}
        />
      )}
    </TournamentWidgetShell>
  );
};
