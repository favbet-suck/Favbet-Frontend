import { useContext, useEffect, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import {
  getTournamentPrizeByCurrency,
  promotionsActions,
  useGetTournamentServiceTournamentInfo,
  usePromotionGames,
  usePromotionsStore
} from '@namespace/promotions';
import {
  useAccountStatuses,
  useActiveCurrency,
  useIsLoggedIn
} from '@namespace/user/src/store';
import { useGetCardContentSettings } from '../../../hooks';
import { formatNumToAmount } from '../../../utils';

const { FETCH_TOURNAMENTS_SERVICE_INFO } = promotionsActions;

type WidgetsListItem = {
  type?: string;
  tournamentId?: string;
  delay?: number | null;
  showLeaderboard?: boolean;
};

export type TournamentWidgetDataParams = {
  feedName?: string;
  tournamentId?: string;
  category?: string;
};

export const useTournamentWidgetData = (
  { feedName, tournamentId, category }: TournamentWidgetDataParams,
  widgetsList: WidgetsListItem[],
  formatPrize = true,
  providedCurrency?: string
) => {
  const isLoggedIn = useIsLoggedIn();
  const [settings]: [{ siteConfig: { defaultCurrency: string } }] =
    useContext(SiteSettingsContext);
  const { isBonusHunter, isAddictedUser } = useAccountStatuses();
  const userCurrency = useActiveCurrency();
  const { defaultCurrency } = settings?.siteConfig || {};
  const currentCurrency = providedCurrency || userCurrency || defaultCurrency;
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();

  const { isTournamentsLoaded, isTournamentsLoading, promotions } =
    usePromotionsStore([
      'isTournamentsLoaded',
      'isTournamentsLoading',
      'promotions'
    ]);

  const [promo] =
    promotions.filter(({ promoId }) => promoId === tournamentId) || [];

  const {
    periodStart,
    periodEnd,
    settingsPerCurrency,
    showTimerInsteadPeriod,
    titleTranslationKey,
    promoId,
    showTakePart,
    tournamentId: promoTournamentId,
    leaderboardPrizes,
    showLeaderboardAtLobby,
    defaultDescriptionTranslationKey,
    title
  } = promo || {};

  const currentWidgetConfig = useMemo(() => {
    const widget = widgetsList.find(
      ({ type, tournamentId: id }) => type === 'tournament' && id === promoId
    );

    return {
      widgetLeaderboardConfig: widget?.showLeaderboard ?? false,
      widgetCarouselDelay: widget?.delay ?? null
    };
  }, [widgetsList, promoId]);
  const { widgetLeaderboardConfig, widgetCarouselDelay } = currentWidgetConfig;

  const { user: tournamentUserInfo, leaderboard } =
    useGetTournamentServiceTournamentInfo(promoTournamentId || '');

  const cardContentSettings = useGetCardContentSettings({
    isLoggedIn,
    tournamentUserInfo,
    isTournamentFinished: new Date() > new Date(periodEnd),
    isTournamentStarted: new Date() >= new Date(periodStart),
    showTakePart,
    leaderboard,
    showLeaderboardAtLobby,
    widgetLeaderboardConfig
  });

  const { games } = usePromotionGames({
    feedNames: feedName || '',
    feedCategory: category || '',
    limit: 36
  });

  const { tournamentPrize, tournamentCurrency, descriptionTranslationKey } =
    getTournamentPrizeByCurrency(settingsPerCurrency, currentCurrency);

  const formattedTournamentPrize = tournamentPrize
    ? formatNumToAmount({
        num: Number(tournamentPrize),
        showCents: false,
        numberOfDecimalPlaces
      })
    : null;

  useEffect(() => {
    if (
      !isEmpty(promoTournamentId) &&
      !isTournamentsLoaded &&
      !isTournamentsLoading &&
      isLoggedIn &&
      promoTournamentId !== undefined
    ) {
      FETCH_TOURNAMENTS_SERVICE_INFO([promoTournamentId]);
    }
  }, [
    isTournamentsLoading,
    isTournamentsLoaded,
    promoTournamentId,
    isLoggedIn
  ]);

  return {
    games,
    promo,
    promoLink: `${useGeneralRoutes().tournament}/${promoId}`,
    tournamentId: promoTournamentId,
    qualificationProgress: tournamentUserInfo?.qualificationProgress,
    leaderboard,
    leaderboardPrizes,
    cardContentSettings,
    formattedTournamentPrize: formatPrize
      ? formattedTournamentPrize
      : tournamentPrize || null,
    titleTranslationKey,
    descriptionTranslationKey:
      descriptionTranslationKey || defaultDescriptionTranslationKey,
    tournamentCurrency,
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    isTournamentFinished: new Date() > new Date(periodEnd),
    isBonusHunter,
    isAddictedUser,
    isUserBlockedShown: cardContentSettings?.isUserBlockedShown,
    isLoggedIn,
    isTournamentsLoaded,
    promoId,
    delay: widgetCarouselDelay,
    title
  };
};

export type TournamentWidgetDataPrepared = ReturnType<
  typeof useTournamentWidgetData
>;
