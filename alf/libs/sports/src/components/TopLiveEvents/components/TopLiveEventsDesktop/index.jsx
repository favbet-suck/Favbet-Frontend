import { useLiteModeForTopEvents } from '@namespace/lite-mode';
import EventsList from '../../../../common/EventsList';
import { TopLiveEventsSkelet } from '../TopLiveEventsSkelet';

export const TopLiveEventsDesktop = ({
  isEventsLoaded,
  eventsIds,
  lineKey,
  type,
  isShowMore,
  isShowShortName,
  pageSize,
  isShowStatUrl,
  isLiveEvents,
  fetchTopLiveEvents
}) => {
  const { isContentVisible, setContentVisible, showLoadIcon } =
    useLiteModeForTopEvents();
  const handleLoadIconClick = () => {
    setContentVisible();
    fetchTopLiveEvents();
  };

  return (!eventsIds.length && !isEventsLoaded) || !isContentVisible ? (
    <TopLiveEventsSkelet
      showLoadIcon={showLoadIcon}
      handleLoadIconClick={handleLoadIconClick}
    />
  ) : (
    <EventsList
      eventsIds={eventsIds}
      lineKey={lineKey}
      type={type}
      isShowMore={isShowMore}
      isShowShortName={isShowShortName}
      pageSize={pageSize}
      isShowStatUrl={isShowStatUrl}
      isLiveEvents={isLiveEvents}
    />
  );
};
