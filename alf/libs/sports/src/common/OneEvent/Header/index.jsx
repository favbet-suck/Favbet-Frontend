import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  EVENT_STATUS,
  ONE_EVENT_HEADER_TABS,
  ONE_EVENT_HEADER_TABS as TABS
} from '../../../constants';
import { useGetPathParams } from '../../../hooks/useGetPathParams';
import { useVideoStream } from '../../../hooks/useVideoStream';
import { useEventFields } from '../../../store';
import EventComments from '../../EventComments';
import { Scoreboards } from '../Scoreboards';
import { Stream } from '../Stream';
import { HeaderLayout } from './HeaderLayout';
import { EventHeaderProvider, useEventHeaderCtxStore } from './store';

import styles from './index.module.css';

export const HeaderBare = ({
  eventId,
  isShowStatUrl,
  isShowScoreboard,
  isShowSportRadarWidget,
  'data-role': dataRole,
  isShowStreamForGuest
}) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const {
    categoryName = '',
    tournamentName = '',
    sportName = '',
    eventStatusType,
    isCachedEvent
  } = useEventFields({
    eventId,
    fields: [
      'categoryName',
      'tournamentName',
      'sportName',
      'eventStatusType',
      'isCachedEvent'
    ]
  });

  const [tabState, setTabState] = useState({
    type: ONE_EVENT_HEADER_TABS.SCORE,
    opened: true
  });
  const { activeSport } = useGetPathParams();
  const isPinned = useEventHeaderCtxStore('isPinned');

  const backTitle = useMemo(
    () =>
      (isDesktop
        ? [sportName, categoryName, tournamentName]
        : [categoryName, tournamentName]
      )
        .filter(Boolean)
        .join(' | '),
    [isDesktop, sportName, categoryName, tournamentName]
  );

  const {
    isReady,
    streamUrl,
    streamPlayerType,
    errorMessage,
    isShowVideo,
    isVideoFree,
    expandVideo,
    trackBroadcast
  } = useVideoStream(eventId, tabState, setTabState, isShowStreamForGuest);

  const isToolsEnabled = isShowStatUrl || isShowScoreboard || isShowVideo;
  const isShowBackHeader = Boolean(backTitle) && (isDesktop || isToolsEnabled);

  const cachedEventTitle = useMemo(() => {
    if (isEmpty(activeSport)) {
      return `web.sportsbook.eventpage.text.${
        eventStatusType === EVENT_STATUS.CANCELLED
          ? 'eventcancelled.short'
          : 'eventfinished.short'
      }`;
    }

    return `web.sportsbook.eventpage.text.${
      eventStatusType === EVENT_STATUS.CANCELLED
        ? 'eventcancelled'
        : 'eventfinished'
    }`;
  }, [activeSport, eventStatusType]);

  return (
    <>
      <Box
        direction="column"
        className={clsx(styles.root, isPinned && styles.pinnedHeader)}
      >
        <HeaderLayout
          data-role={dataRole}
          isShowScoreboard={isShowScoreboard}
          isShowSportRadarWidget={isShowSportRadarWidget}
          expandVideo={expandVideo}
          isShowVideo={isShowVideo && !isCachedEvent}
          isVideoFree={isVideoFree && !isCachedEvent}
          eventId={eventId}
          backTitle={backTitle}
          isShowBackHeader={isShowBackHeader}
          tabState={tabState}
          setTabState={setTabState}
          isDesktop={isDesktop}
        />
        {tabState.opened && (
          <>
            {tabState.type === TABS.SCORE && (
              <Scoreboards
                data-role={dataRole}
                eventId={eventId}
                isShowScoreboard={isShowScoreboard}
                isShowSportRadarWidget={isShowSportRadarWidget}
              />
            )}
            {tabState.type === TABS.VIDEO && !isCachedEvent && (
              <Stream
                isReady={isReady}
                streamUrl={streamUrl}
                streamPlayerType={streamPlayerType}
                errorMessage={errorMessage}
                eventId={eventId}
                restrictSize={!isVideoFree}
                trackBroadcast={trackBroadcast}
              />
            )}
          </>
        )}
        <EventComments
          eventId={eventId}
          classNames={{
            commentsContainerClass: styles.commentsContainer,
            commentItemClass: styles.commentItemClass
          }}
        />
      </Box>
      {isCachedEvent && (
        <Box justify="center" align="center" className={styles.cachedEventInfo}>
          <Box align="center" right="s">
            <Icon
              size="s"
              name="icons/general/state/info"
              color="state_warning"
            />
          </Box>
          <AText size="s" breed="BU" color="state_warning">
            {t(cachedEventTitle)}
          </AText>
        </Box>
      )}
    </>
  );
};

export const Header = (props) => (
  <EventHeaderProvider>
    <HeaderBare {...props} />
  </EventHeaderProvider>
);
