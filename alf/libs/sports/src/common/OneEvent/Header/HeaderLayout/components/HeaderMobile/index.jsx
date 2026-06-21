import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { SERVICE_IDS, SERVICE_IDS_TYPES_MAP } from '@namespace/bets';
import { useOtherSettings, useShowStatistics } from '@namespace/cms';
import { IS_WIDGET } from '@namespace/widget';
import {
  EVENT_STATUS,
  ONE_EVENT_HEADER_TABS,
  ONE_EVENT_HEADER_TABS as TABS,
  SUMMARIES_RESULT_TYPE_IDS
} from '../../../../../../constants';
import {
  useEventFields,
  useIsSummariesScoreboard
} from '../../../../../../store';
import EventFavoriteStar from '../../../../../EventFavoriteStar';
import { useShowScoreboard } from '../../../../hooks/useShowScoreboard';
import { getSportRadarMatchId } from '../../../../utils';
import AdditionalStatistics from '../../../AdditionalStatistics';
import { BackHeader } from '../../../BackHeader';
import { ScoreTable } from '../../../ScoreTable';
import Summaries from '../../../Summaries';
import {
  ExpandIcon,
  PinIcon,
  ScoreboardIcon,
  StatisticsIcon,
  VideoIcon
} from '../FilterIcons';

import styles from './index.module.css';

export const HeaderMobile = ({
  isShowScoreboard: isShowScoreboardCms,
  isShowSportRadarWidget,
  expandVideo,
  isShowVideo,
  isVideoFree,
  tabState,
  setTabState,
  isShowBackHeader,
  backTitle,
  eventId
}) => {
  const [eventResultText, setEventResultText] = useState('');
  const { isSummariesScoreboard } = useIsSummariesScoreboard(eventId);
  const {
    serviceId,
    eventEnetStatUrl,
    eventStatusType,
    scoreboard,
    eventResultId,
    sportId
  } = useEventFields({
    eventId,
    fields: [
      'serviceId',
      'eventEnetStatUrl',
      'eventStatusType',
      'scoreboard',
      'sportId',
      'eventResultId'
    ]
  });
  const matchId = getSportRadarMatchId(eventEnetStatUrl);
  const { isAdditionalStatisticEnabled } = useOtherSettings();

  const isDisplayExpandIcon = useMemo(
    () =>
      serviceId === SERVICE_IDS[SERVICE_IDS_TYPES_MAP.PRE_MATCH] ||
      /pandascore.co/.test(eventEnetStatUrl) ||
      matchId ||
      tabState.type === ONE_EVENT_HEADER_TABS.VIDEO,
    [eventEnetStatUrl, matchId, serviceId, tabState.type]
  );

  const isShowStatIcon = useShowStatistics(eventEnetStatUrl);

  const { isShowScoreboard } = useShowScoreboard({
    eventId,
    isShowScoreboard: isShowScoreboardCms,
    isShowSportRadarWidget
  });

  return (
    <Box
      direction="column"
      className={clsx([styles.root, IS_WIDGET && styles.widget])}
    >
      {backTitle && (
        <BackHeader
          title={backTitle}
          sportId={sportId}
          eventId={eventId}
          data-role="back-header"
        >
          <EventFavoriteStar
            eventId={Number(eventId)}
            serviceId={serviceId}
            className={styles.favoriteStar}
            size="m"
            color="line_header_txt"
            amplitudeEntryPoint="event"
          />
        </BackHeader>
      )}
      {(serviceId === SERVICE_IDS[SERVICE_IDS_TYPES_MAP.LIVE] ||
        (eventStatusType === EVENT_STATUS.FINISHED && scoreboard)) &&
        (isSummariesScoreboard ||
        SUMMARIES_RESULT_TYPE_IDS.includes(eventResultId) ? (
          <Summaries eventId={eventId} />
        ) : (
          <ScoreTable
            eventId={eventId}
            setEventResultText={setEventResultText}
          />
        ))}
      {eventResultText && (
        <Box
          justify="center"
          padding="xs 0"
          className={styles.eventResultTextContainer}
        >
          <AText breed="B" size="s" color="line_txt_1">
            {eventResultText}
          </AText>
        </Box>
      )}
      {isAdditionalStatisticEnabled &&
        serviceId === SERVICE_IDS[SERVICE_IDS_TYPES_MAP.LIVE] && (
          <div className={styles.additionalStats}>
            <AdditionalStatistics eventId={eventId} />
          </div>
        )}
      {isShowBackHeader && (isShowStatIcon || isShowVideo) && (
        <Box
          padding="0 s"
          justify="between"
          align="center"
          className={styles.tabsPanel}
        >
          <Box gap="m">
            {isShowScoreboard && eventEnetStatUrl && (
              <ScoreboardIcon tabState={tabState} setTabState={setTabState} />
            )}
            {isShowVideo && (
              <VideoIcon
                tabState={tabState}
                expandVideo={expandVideo}
                isVideoFree={isVideoFree}
              />
            )}
            {isShowStatIcon && (
              <StatisticsIcon
                eventEnetStatUrl={eventEnetStatUrl}
                eventId={Number(eventId)}
                amplitudeEntryPoint="event"
              />
            )}
          </Box>
          <Box gap="m">
            {!IS_WIDGET && <PinIcon />}
            {isDisplayExpandIcon && (
              <ExpandIcon
                setIsTabOpen={() =>
                  setTabState((prevState) => ({
                    type: prevState.type || TABS.SCORE,
                    opened: !prevState.opened
                  }))
                }
                isTabOpen={tabState.opened}
              />
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};
