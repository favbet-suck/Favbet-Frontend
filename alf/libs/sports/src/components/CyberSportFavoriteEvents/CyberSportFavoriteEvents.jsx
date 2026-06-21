import { useEffect } from 'react';
import { pathOr } from 'ramda';
import {
  useConfig,
  useGeneralRoutes,
  useIsComponentStillOnItsPage
} from '@namespace/cms';
import { useShallowMemo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory, useRouteOptionalParams } from '@namespace/router';
import { PrivateContentLoader } from '@namespace/user';
import {
  EventsLineHeader,
  EventsLineHeadGroups,
  EventsLineTitle,
  FavoritesEmptyState,
  Line,
  WidgetWrapper
} from '../../common';
import { LINE_KEY, MODE, SPORT_IDS } from '../../constants';
import { useActiveHeadGroups } from '../../hooks/useActiveHeadGroups';
import { useGetListOfEvents } from '../../hooks/useGetListOfEvents';
import { useRemoveLine } from '../../hooks/useRemoveLine';
import {
  sportsbookActions,
  useEventsIdsBySportId,
  useSportsbookStore
} from '../../store';

import styles from './index.module.css';

const { SET_EVENTS } = sportsbookActions;

export const CyberSportFavoriteEvents = ({ id, serviceId, isLiveEvents }) => {
  const sportId = SPORT_IDS.CYBERSPORT;
  const isFavoritesLoaded = useSportsbookStore('isFavoritesLoaded');
  const favoriteEvents = useSportsbookStore(
    pathOr([], ['favorites', 'events'])
  );
  const favoriteEventsMemo = useShallowMemo(favoriteEvents);
  const { t, language: lang } = useI18n();
  const { replace } = useHistory();
  const { cyberSportFavorites } = useGeneralRoutes();
  const { isLoading, fetchEvents } = useGetListOfEvents();

  const { config } = useConfig(id);
  const {
    isUserGroupsEnabled,
    isShowEventGroup,
    groupsAmount,
    isDisplayHeadMarkets = true
  } = config;

  const lineKey = `${LINE_KEY.CYBERSPORT_FAVORITES}-${serviceId}`;

  const { optional = [] } = useRouteOptionalParams(`${cyberSportFavorites}/*`);

  const eventsBySportId = useEventsIdsBySportId(lineKey);
  const cyberSportEventsIds = eventsBySportId[sportId] || {};

  const [activeHeadGroups, setActiveHeadGroups] = useActiveHeadGroups(
    isUserGroupsEnabled,
    groupsAmount,
    sportId,
    serviceId
  );
  const checkIsComponentStillOnItsPage = useIsComponentStillOnItsPage();

  useEffect(() => {
    if (!checkIsComponentStillOnItsPage()) {
      return;
    }

    if (favoriteEventsMemo.length) {
      fetchEvents({
        eventIds: favoriteEventsMemo,
        serviceId,
        lineKey
      });
    } else {
      SET_EVENTS({ events: [], lineKey });
    }
  }, [
    lang,
    serviceId,
    lineKey,
    checkIsComponentStillOnItsPage,
    favoriteEventsMemo,
    fetchEvents
  ]);

  const sportName = t('sportsbook.favorites.cybersport');

  useRemoveLine(lineKey);

  const isEmptyVisible = !cyberSportEventsIds.length;

  useEffect(() => {
    if (optional.length > 0) {
      replace(cyberSportFavorites);
    }
  }, []);

  return (
    <WidgetWrapper className={styles.widget}>
      <EventsLineHeader borderBottom={true}>
        <EventsLineTitle
          title={sportName}
          sportId={sportId}
          subtitle={serviceId === MODE.IN_PLAY ? 'Live' : null}
          classNames={{
            subtitleClassName: styles.live
          }}
        />
        {!isEmptyVisible && (
          <EventsLineHeadGroups
            sport={{ sportId }}
            isHeadGroupsSortingEnabled={true}
            activeHeadGroups={activeHeadGroups}
            setActiveHeadGroups={setActiveHeadGroups}
            isDisplayHeadMarkets={isDisplayHeadMarkets}
          />
        )}
      </EventsLineHeader>
      <PrivateContentLoader classNames={styles.userLoader}>
        {isEmptyVisible ? (
          <FavoritesEmptyState
            serviceId={serviceId}
            isBackHeaderVisible={false}
          />
        ) : (
          <Line
            id={id}
            eventsToShow={cyberSportEventsIds}
            isShowEventGroup={isShowEventGroup}
            sportSlug={sportName}
            activeHeadGroups={activeHeadGroups}
            isCategoriesExpanded={true}
            lineKey={lineKey}
            isEventsLoading={!isFavoritesLoaded || isLoading}
            isLiveEvents={isLiveEvents}
          />
        )}
      </PrivateContentLoader>
    </WidgetWrapper>
  );
};
