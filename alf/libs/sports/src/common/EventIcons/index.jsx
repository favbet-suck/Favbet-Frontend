import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useShowStatistics } from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useUserSettings } from '@namespace/user/src/store';
import { LINE_VIEW } from '../../constants';
import { useGetPandascorePageUrl } from '../../hooks/useGetPandascorePageUrl';
import { useVideoStreamInfo } from '../../hooks/useVideoStreamInfo';
import { useEventFields } from '../../store';

import styles from './index.module.css';

export const EventIcons = ({
  eventId,
  isShowMarketsCount = true,
  classNames = {},
  isIconsClickable = true,
  isLiveEvents = false,
  amplitudeEntryPoint
}) => {
  const { lineViewType } = useUserSettings(['lineViewType']);

  const { marketsCountClass } = classNames;
  const logAmplitude = useLogAmplitude();
  const { cyberSport } = useGeneralRoutes();
  const { eventEnetStatUrl, marketCount, sportId, eventName, sportName } =
    useEventFields({
      eventId,
      fields: [
        'eventEnetStatUrl',
        'marketCount',
        'sportId',
        'eventName',
        'sportName'
      ]
    });

  const { isShowVideo: isShowVideoIcon, isVideoFree } = useVideoStreamInfo({
    eventId,
    isLive: isLiveEvents
  });

  const statUrl = useGetPandascorePageUrl(eventEnetStatUrl);
  const onStatsOpen = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      logAmplitude({
        actionName: LOG_ACTIONS.SPORTS_BOOK_STATISTIC_CLICK,
        attributes: {
          entry_point: amplitudeEntryPoint,
          event_id: eventId,
          event_name: eventName,
          sport_id: sportId,
          sport_name: sportName
        },
        isMatchPath: true,
        additionalRoutes: { cybersport: cyberSport }
      });

      window.open(statUrl, '_blank');
    },
    [
      amplitudeEntryPoint,
      cyberSport,
      statUrl,
      eventId,
      eventName,
      logAmplitude,
      sportId,
      sportName
    ]
  );

  const isShowStatIcon = useShowStatistics(eventEnetStatUrl);

  return (
    <Box align="center" className={styles.icons}>
      {isShowVideoIcon && (
        <Icon
          data-role="sportsBook-event-videoIcon"
          className={styles.iconItem}
          size="xs"
          name={`icons/general/state/video${isVideoFree ? '-free' : ''}`}
          color={isVideoFree ? 'accent_color_5' : 'accent_color_3'}
        />
      )}
      {isShowStatIcon && (
        <Box
          align="center"
          className={clsx(
            lineViewType === LINE_VIEW.TABLE && styles.iconItemTable
          )}
          onClick={isIconsClickable ? onStatsOpen : null}
        >
          <Icon
            data-role="event-statistics-icon"
            className={styles.iconItem}
            size="xs"
            name="icons/event/statistics"
            color="line_infotxt_5"
          />
        </Box>
      )}
      {isShowMarketsCount && (
        <AText
          size="xs"
          breed="R"
          color="line_infotxt_5"
          data-role="sport-event-markets-counter"
          className={clsx(
            styles.iconItem,
            styles.marketsCount,
            marketsCountClass
          )}
        >
          {`+${marketCount}`}
        </AText>
      )}
    </Box>
  );
};
