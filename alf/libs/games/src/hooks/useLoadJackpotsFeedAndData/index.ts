import { useOtherSettings } from '@namespace/cms';
import { LOBBY_GAMES_SECTION_COUNT, WIDGET_TYPES } from '../../constants';
import { useIsFeedDataLoaded } from '../../store';
import { useLoadCasinoFeed } from '../useLoadCasinoFeed';
import { useLoadJackpotByProviderAndJackpotCode } from '../useLoadJackpotByProviderAndJackpotCode';

type JackpotType = {
  providerId: string;
  showJackpotWidget?: boolean;
  showJackpotTickers?: boolean;
  jackpotCode?: string;
};

export const useLoadJackpotsFeedAndData = ({
  jackpots,
  widgetsList,
  limit = LOBBY_GAMES_SECTION_COUNT,
  minJackpotsAmount = 3,
  updateInterval
}: {
  jackpots: JackpotType[];
  widgetsList?: { type: string }[];
  limit?: number;
  minJackpotsAmount?: number;
  updateInterval?: number;
}) => {
  const { jackpotsWidgetConfig } = useOtherSettings();
  const { jackpotsWidgetFeedName = '' } = jackpotsWidgetConfig ?? {};

  const isJackpotCarouselWidgetTurnedOn = widgetsList?.some(
    (widget) => widget.type === WIDGET_TYPES.JACKPOT_CAROUSEL
  );
  const jackpotsToLoad = jackpots
    ?.filter(
      (jackpot) => jackpot.showJackpotWidget || jackpot.showJackpotTickers
    )
    .map(({ providerId, showJackpotWidget, jackpotCode }) => ({
      providerId,
      showJackpotWidget,
      jackpotCode
    }));

  const isJackpotsEnoughToLoadFeed = Boolean(
    jackpotsToLoad?.filter((jackpot) => jackpot.showJackpotWidget)?.length >=
      minJackpotsAmount
  );

  const isJackpotsFeedShouldBeLoaded =
    isJackpotsEnoughToLoadFeed &&
    isJackpotCarouselWidgetTurnedOn &&
    jackpotsWidgetFeedName;

  useLoadCasinoFeed({
    feedNames: jackpotsWidgetFeedName,
    condition: isJackpotsFeedShouldBeLoaded,
    limit
  });
  useLoadJackpotByProviderAndJackpotCode({
    preparedJackpots: jackpotsToLoad,
    shouldBeLoaded: Boolean(jackpotsToLoad?.length),
    updateInterval
  });

  const isJackpotsFeedLoaded = useIsFeedDataLoaded(jackpotsWidgetFeedName);

  return {
    isJackpotsFeedLoading: isJackpotsFeedShouldBeLoaded
      ? !isJackpotsFeedLoaded
      : false
  };
};
