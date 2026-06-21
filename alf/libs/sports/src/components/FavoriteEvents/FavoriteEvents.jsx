import { useEffect } from 'react';
import { pathOr } from 'ramda';
import { useGeneralRoutes, useIsComponentStillOnItsPage } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useShallowMemo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useRouteOptionalParams } from '@namespace/router';
import { FavoritesEmptyState, PreMatchLine, WidgetWrapper } from '../../common';
import BackHeader from '../../common/BackHeader';
import { LINE_KEY, MODE } from '../../constants';
import { useGetListOfEvents } from '../../hooks/useGetListOfEvents';
import { useRemoveLine } from '../../hooks/useRemoveLine';
import {
  sportsbookActions,
  useEventsIdsBySportId,
  useSportsbookStore
} from '../../store';

import styles from './index.module.css';

const { SET_EVENTS } = sportsbookActions;

const FavoriteEventsWrapper = ({ id, serviceId, isLiveEvents }) => {
  const favoriteEvents = useSportsbookStore(
    pathOr([], ['favorites', 'events'])
  );
  const favoriteEventsMemo = useShallowMemo(favoriteEvents);
  const { t } = useI18n();
  const { preMatchLobby, preMatchFavorites, liveFavorites } =
    useGeneralRoutes();
  const { push, replace } = useHistory();
  const { isDesktop } = useDeviceStore();
  const { isLoading, fetchEvents } = useGetListOfEvents();

  const lineKey = `${LINE_KEY.FAVORITES}-${serviceId}`;
  const eventsBySportId = useEventsIdsBySportId(lineKey);
  const isBackHeaderVisible = !isDesktop && serviceId === MODE.PRE_MATCH;
  const { optional = [] } = useRouteOptionalParams(
    `${isLiveEvents ? liveFavorites : preMatchFavorites}/*`
  );
  const checkIsComponentStillOnItsPage = useIsComponentStillOnItsPage();

  // todo check when to show loader
  useEffect(() => {
    if (!checkIsComponentStillOnItsPage()) {
      return;
    }

    if (favoriteEventsMemo?.length) {
      fetchEvents({
        eventIds: favoriteEventsMemo,
        serviceId,
        lineKey
      });
    } else {
      SET_EVENTS({ events: [], lineKey });
    }
  }, [
    favoriteEventsMemo,
    serviceId,
    lineKey,
    checkIsComponentStillOnItsPage,
    fetchEvents
  ]);

  const onGoBack = () => push(preMatchLobby);

  useRemoveLine(lineKey);

  useEffect(() => {
    if (optional.length > 0) {
      replace(isLiveEvents ? liveFavorites : preMatchFavorites);
    }
  }, []);

  if (Object.keys(eventsBySportId).length === 0) {
    return (
      <FavoritesEmptyState
        isBackHeaderVisible={isBackHeaderVisible}
        onGoBack={onGoBack}
        classNames={{ containerClassName: styles.emptySpaceContainer }}
      />
    );
  }

  return (
    <WidgetWrapper>
      {isBackHeaderVisible && (
        <BackHeader
          containerClassName={styles.backHeaderContainer}
          title={t('sportsbook.favorites')}
          arrowBackIcon={
            <Icon
              name="icons/general/nav/back"
              color="line_header_txt"
              size="s"
            />
          }
          showArrowBack={true}
          onBackClick={onGoBack}
        />
      )}
      {Object.entries(eventsBySportId).map(([sportId, eventsIdsBySport]) => (
        <PreMatchLine
          key={sportId}
          id={id}
          lineKey={lineKey}
          sportId={sportId}
          eventsIdsBySport={eventsIdsBySport}
          isLoading={isLoading}
          serviceId={serviceId}
          backLink={preMatchLobby}
          isExpandedDefault={true}
          isLiveEvents={isLiveEvents}
        />
      ))}
    </WidgetWrapper>
  );
};

export default FavoriteEventsWrapper;
