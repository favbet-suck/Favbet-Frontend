import {
  useGeneralRoutes,
  useIsComponentStillOnItsPage,
  useOtherSettings
} from '@namespace/cms';
import { Meta } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import { useRouteOptionalParams } from '@namespace/router';
import { EVENT_STATUS, SPORT_NONE_PATH } from '../../../constants';
import { useEventFields, useLine } from '../../../store';
import { EmptyState404 } from '../../EmptyState404';
import { Header } from '../Header';
import Event from './Event';
import { EventMarketSkelet } from './EventMarketSkelet';

export const EventContent = ({
  isLoading = true,
  isShowFavorite,
  isShowScoreboard,
  eventId,
  lineKey,
  sportSlug,
  isShowStatUrl,
  isCachedEvent,
  isShowSportRadarWidget,
  isIncorrectPath = false,
  slugPath,
  isShowStreamForGuest
}) => {
  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const { preMatchLobby, preMatchEvent, liveEvent } = useGeneralRoutes();
  const checkIsComponentStillOnItsPage = useIsComponentStillOnItsPage();
  const isOnPage = checkIsComponentStillOnItsPage();
  const line = useLine(lineKey);
  const { eventsIds = [], eventsMarketsIds } = line || {};
  const { pathname } = useLocation();
  const currentPathname = pathname.includes(liveEvent)
    ? liveEvent
    : preMatchEvent;

  const { optional = [] } = useRouteOptionalParams(`${currentPathname}/*`);
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.event;

  const {
    eventName,
    eventStatusType,
    eventDt,
    eventResultTotal,
    sportName,
    categoryName,
    tournamentName
  } = useEventFields({
    eventId,
    fields: [
      'eventName',
      'eventStatusType',
      'eventDt',
      'eventResultTotal',
      'sportName',
      'categoryName',
      'tournamentName'
    ]
  });

  const startTime = f
    .getDateTime({ date: eventDt * 1000 }) // convert to milliseconds
    .toFormat(DATE_FORMATS_TYPES.DEPOSIT_HISTORY_DATE_TIME)
    .replace(/\//gi, '.');

  const metaParams = [
    sportName,
    categoryName,
    tournamentName,
    eventName,
    eventStatusType === EVENT_STATUS.IN_PROGRESS && eventResultTotal
      ? eventResultTotal.split(' ')[0]
      : startTime
  ];

  if (
    isOnPage &&
    ((!isLoading && line && !eventsIds.length) ||
      (isIncorrectPath && slugPath !== SPORT_NONE_PATH) ||
      (optional.length !== 2 && !window.IS_SSR))
  ) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        text={t(screenType?.text) || t('sportsbook.emptyState.noEvent')}
        linkPath={screenType?.linkPath || preMatchLobby}
        linkText={t(screenType?.linkText) || t('home')}
      />
    );
  }

  if (isLoading && !isCachedEvent && (!eventsIds.length || !eventsMarketsIds)) {
    return <EventMarketSkelet />;
  }

  if (eventsIds.length && (eventsMarketsIds || isCachedEvent)) {
    return (
      <>
        <Meta replacers={metaParams} />
        <Header
          eventId={eventId}
          isShowFavorite={isShowFavorite}
          isShowStatUrl={isShowStatUrl}
          isShowScoreboard={isShowScoreboard}
          isShowSportRadarWidget={isShowSportRadarWidget}
          isShowStreamForGuest={isShowStreamForGuest}
          data-role={`event-header-${eventId}`}
        />
        {!isCachedEvent && (
          <Event eventId={eventId} lineKey={lineKey} sportSlug={sportSlug} />
        )}
      </>
    );
  }

  return null; // !isLoading && eventsIds.length && !eventsMarketsIds
};
