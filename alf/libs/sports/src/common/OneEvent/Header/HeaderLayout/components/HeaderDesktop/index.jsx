import { useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { SERVICE_IDS, SERVICE_IDS_TYPES_MAP } from '@namespace/bets';
import { useOtherSettings, useShowStatistics } from '@namespace/cms';
import { IS_WIDGET } from '@namespace/widget';
import {
  EVENT_STATUS,
  SUMMARIES_RESULT_TYPE_IDS
} from '../../../../../../constants';
import {
  useEventFields,
  useIsSummariesScoreboard
} from '../../../../../../store';
import EventFavoriteStar from '../../../../../EventFavoriteStar';
import { useShowScoreboard } from '../../../../hooks/useShowScoreboard';
import AdditionalStatistics from '../../../AdditionalStatistics';
import { BackHeader } from '../../../BackHeader';
import { ScoreTable } from '../../../ScoreTable';
import Summaries from '../../../Summaries';
import {
  PinIcon,
  ScoreboardIcon,
  StatisticsIcon,
  VideoIcon
} from '../FilterIcons';

import styles from './index.module.css';

export const HeaderDesktop = ({
  'data-role': dataRole,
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
    eventEnetStatUrl = '',
    eventStatusType,
    scoreboard,
    serviceId,
    eventResultId
  } = useEventFields({
    eventId,
    fields: [
      'eventEnetStatUrl',
      'eventStatusType',
      'scoreboard',
      'serviceId',
      'eventResultId'
    ]
  });
  const { isAdditionalStatisticEnabled } = useOtherSettings();

  const isShowStatIcon = useShowStatistics(eventEnetStatUrl);
  const { isShowScoreboard } = useShowScoreboard({
    eventId,
    isShowScoreboard: isShowScoreboardCms,
    isShowSportRadarWidget
  });

  return (
    <Box direction="column" className={clsx(IS_WIDGET && styles.widget)}>
      {isShowBackHeader && (
        <BackHeader data-role={dataRole} title={backTitle} eventId={eventId}>
          <Box gap="m" margin="0 s">
            {isShowScoreboard && (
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
            <EventFavoriteStar
              eventId={Number(eventId)}
              size="m"
              serviceId={serviceId}
              amplitudeEntryPoint="event"
            />
            {!IS_WIDGET && <PinIcon />}
          </Box>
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
    </Box>
  );
};
