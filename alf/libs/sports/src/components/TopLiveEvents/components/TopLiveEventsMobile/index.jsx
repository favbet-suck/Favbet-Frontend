import { Box } from '@alf/uikit';
import { useOnSlideMove } from '@namespace/common';
import { useLiteModeForTopEvents } from '@namespace/lite-mode';
import { EventCard, EventsSlider } from '../../../../common';
import { TopLiveEventsSkelet } from '../TopLiveEventsSkelet';

import styles from './index.module.css';

export const TopLiveEventsMobile = ({
  isEventsLoaded,
  eventsIds,
  lineKey,
  isShowShortName,
  isShowFlag,
  isShowStatUrl,
  isLiveEvents,
  fetchTopLiveEvents
}) => {
  const { setIsMove } = useOnSlideMove();
  const { isContentVisible, setContentVisible, showLoadIcon } =
    useLiteModeForTopEvents();
  const handleLoadIconClick = () => {
    setContentVisible();
    fetchTopLiveEvents();
  };

  return (!eventsIds.length && !isEventsLoaded) || !isContentVisible ? (
    <Box className={styles.skeletonContainer}>
      <TopLiveEventsSkelet
        showLoadIcon={showLoadIcon}
        handleLoadIconClick={handleLoadIconClick}
      />
    </Box>
  ) : (
    eventsIds.length > 0 && (
      <EventsSlider setIsMove={setIsMove} className={styles.sliderContainer}>
        {eventsIds.map((eventId) => (
          <EventCard
            key={`top-live-${eventId}`}
            eventId={eventId}
            lineKey={lineKey}
            isShowShortName={isShowShortName}
            isShowFlag={isShowFlag}
            isShowStatUrl={isShowStatUrl}
            isLiveEvents={isLiveEvents}
            amplitudeEntryPoint="top-live-events"
          />
        ))}
      </EventsSlider>
    )
  );
};
