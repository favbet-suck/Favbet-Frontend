import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  GamesCarousel,
  TournamentActions,
  TournamentWidgetShell,
  useGetPromotionTournamentWidgetData,
  useTournamentWidgetData
} from '@namespace/games';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import DateTime from '../../../../../components/Promo/components/DateTime';
import { GamesCarouselItem } from './GamesCarouselItem';
import { TournamentInfo } from './TournamentInfo';

import actionStyles from './Actions/index.module.css';
import styles from './index.module.css';

const TournamentWidget = (props) => {
  const { config, delay: configDelay, logoPath, colorPattern } = props;

  const { widgetsList = [], casinoType } = config;
  useGetPromotionTournamentWidgetData(widgetsList, true);

  const currency = useGetCurrentCurrency();

  const tournamentData = useTournamentWidgetData(props, [], false, currency);

  const {
    titleTranslationKey,
    formattedTournamentPrize,
    tournamentCurrency,
    games = [],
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
    tournamentId,
    delay,
    descriptionTranslationKey
  } = tournamentData;

  return (
    <TournamentWidgetShell
      classNames={{
        wrapper: styles.wrapper,
        bg: styles.bg
      }}
      tournamentData={tournamentData}
    >
      <TournamentInfo
        titleTranslationKey={titleTranslationKey}
        descriptionTranslationKey={descriptionTranslationKey}
        formattedTournamentPrize={formattedTournamentPrize}
        tournamentCurrency={tournamentCurrency}
        logoPath={logoPath}
        colorPattern={colorPattern}
      />

      <Box direction="column" align="center" className={styles.countWrapper}>
        <DateTime
          isPromoItem={true}
          promoData={tournamentData}
          isWithExtraSpace={false}
          isFinishBtnWithBackground={true}
          showTimerInsteadPeriod={showTimerInsteadPeriod}
          periodStart={periodStart}
          periodEnd={periodEnd}
          finishedTextColor="po_txt_color_4"
          dateTextColor="po_txt_color_1"
          isColumnDirection={true}
          isTimerLabelVisible={true}
          classNamesTimer={{
            wrapperColumn: styles.timerWrapperColumn,
            timerWrapper: styles.timerWrapper,
            timerText: styles.timerTypeLabel,
            timerBackground: styles.timerBackground,
            timerBackgroundTxt: styles.timerBackgroundTxt
          }}
        />
      </Box>

      <GamesCarousel
        classNames={{
          wrapperCarousel: styles.wrapperCarousel,
          carousel: styles.carousel
        }}
        delay={configDelay || delay}
        spaceBetween={4}
      >
        {games.map((game) => (
          <GamesCarouselItem
            key={game.gameId}
            game={game}
            casinoType={casinoType}
          />
        ))}
      </GamesCarousel>

      {(!isLoggedInUser || isTournamentsLoaded) && (
        <TournamentActions
          cardContentSettings={cardContentSettings}
          promoLink={promoLink}
          qualificationProgress={qualificationProgress}
          leaderboard={leaderboard}
          leaderboardPrizes={leaderboardPrizes}
          tournamentId={tournamentId}
          promoId={tournamentData.promoId}
          classNames={{
            takePartBtnWrapper: actionStyles.takePartBtnWrapper,
            detailsButton: actionStyles.button,
            leaderboardWrapper: actionStyles.leaderboardWrapper,
            leaderboard: {
              leaderboardItem: actionStyles.leaderboardItem,
              prize: actionStyles.leaderboardPrize,
              leaderboardPlace: actionStyles.leaderboardPlace,
              leaderboardPlaceYou: actionStyles.leaderboardPlaceYou,
              you: actionStyles.you
            },
            qualificationProgress: {
              qualificationProgressWrapper:
                actionStyles.qualificationProgressWrapper
            }
          }}
          qualificationProgressProps={{
            progressColor: 'accent_color_5',
            containerColor: 'po_bg_color_4',
            textSize: 'm',
            textColor: 'txt_color_2',
            valueColor: 'txt_color_1',
            labelBreed: 'R',
            valueBreed: 'R',
            progressBarClassNames: {
              progressBarContainerClassName: actionStyles.progressBarContainer
            }
          }}
          actionButtonProps={{
            actionType: 'color1'
          }}
          leaderboardProps={{
            isWithoutPoints: false,
            userMaskIdStarCount: 3
          }}
        />
      )}
    </TournamentWidgetShell>
  );
};

const TournamentWidgetWrapper = (props) => {
  const { tournamentWidget = {} } = useOtherSettings();
  const { enabled } = tournamentWidget;

  const mergedProps = {
    ...props,
    ...tournamentWidget
  };

  if (!enabled) {
    return null;
  }

  return <TournamentWidget {...mergedProps} />;
};

export default TournamentWidgetWrapper;
