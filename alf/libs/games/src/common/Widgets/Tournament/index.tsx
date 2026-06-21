import DateTime from '@namespace/promotions/src/common/DateTime';
import { PROMO_TYPES } from '@namespace/promotions/src/constants';
import { useGetThemeConfig } from '@namespace/themes';
import { useGetPromotionTournamentWidgetData } from '../../../hooks';
import type { CasinoTypeUnion } from '../../../types';
import { TournamentActions } from './Actions';
import { GamesCarousel } from './GamesCarousel';
import { GamesCarouselItem } from './GamesCarouselItem';
import { TournamentHeader } from './Header';
import { TournamentWidgetShell } from './TournamentWidgetShell';
import {
  TournamentWidgetDataParams,
  TournamentWidgetDataPrepared,
  useTournamentWidgetData
} from './useTournamentWidgetData';

import stylesCarousel from './GamesCarousel/index.module.css';
import stylesHeader from './Header/index.module.css';
import styles from './index.module.css';

type WidgetsListItem = {
  type: string;
  tournamentId?: string;
  delay?: number | null;
};

type TournamentWidgetProps = TournamentWidgetDataParams & {
  config: {
    widgetsList?: WidgetsListItem[];
    casinoType: CasinoTypeUnion;
  };
};

export const TournamentWidget = (props: TournamentWidgetProps) => {
  const { config } = props;
  const { widgetsList = [], casinoType } = config;
  const { config: partnerConfig = {} } = useGetThemeConfig('TournamentWidget');

  const { dateTextColor = 'accent_color_3' } = partnerConfig as {
    dateTextColor?: string;
  };
  useGetPromotionTournamentWidgetData(widgetsList);

  const tournamentData: TournamentWidgetDataPrepared = useTournamentWidgetData(
    props,
    widgetsList
  );

  const {
    titleTranslationKey,
    formattedTournamentPrize,
    tournamentCurrency,
    games = [],
    showTimerInsteadPeriod,
    // periodStart,
    // periodEnd,
    isLoggedIn,
    isTournamentsLoaded,
    cardContentSettings,
    promoLink,
    qualificationProgress,
    leaderboard,
    leaderboardPrizes,
    tournamentId,
    promoId,
    delay,
    title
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
        titleText={title}
        titleTranslationKey={titleTranslationKey}
        formattedTournamentPrize={formattedTournamentPrize}
        tournamentCurrency={tournamentCurrency}
        className={stylesHeader.tournamentTitle}
        classNames={{
          prizeSize: stylesHeader.prizeSize,
          title: stylesHeader.title
        }}
        titleColor="txt_color_4"
        prizeColor="accent_color_3"
      />

      <DateTime
        promoData={tournamentData?.promo}
        showTimerInsteadPeriod={showTimerInsteadPeriod}
        dateTextColor={dateTextColor as string}
        activePromoType={PROMO_TYPES.promotion}
      />

      <GamesCarousel
        classNames={{
          wrapperCarousel: stylesCarousel.wrapper,
          carousel: stylesCarousel.carousel
        }}
        delay={delay ?? undefined}
      >
        {games.map((game, index) => (
          <GamesCarouselItem
            key={game.gameId}
            game={game}
            casinoType={casinoType}
            index={index}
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
          tournamentId={String(tournamentId || '')}
          promoId={promoId}
        />
      )}
    </TournamentWidgetShell>
  );
};
