import { useComponentConfig } from '@namespace/cms';
import { useCustomFilterEvents } from '../../../../hooks/useCustomFilterEvents';
import { useEventsByIdsToShow } from '../../../../store';
import Line from '../../../Line';

const emptyArr = [];
export const CustomFilterLine = ({
  filter,
  sport,
  categoryIds = emptyArr,
  tournamentsIds = emptyArr,
  lineKey,
  activeHeadGroups,
  isShowFlag,
  isExpanded,
  isShowEmpty,
  isCollapsibleTournaments,
  isLiveEvents,
  isReady
}) => {
  const {
    isHeadGroupsSortingEnabled,
    isShowEventGroup,
    activeHeadGroupsAmount
  } = useComponentConfig();

  const { loadMoreEvents, isLoadingMore, isEventsLoading } =
    useCustomFilterEvents({
      lineKey,
      sportId: sport.sportId,
      filter,
      categoryId: categoryIds[0],
      tournamentsIds
    });
  const eventsToShow = useEventsByIdsToShow(lineKey, tournamentsIds);

  return (
    <>
      <Line
        eventsToShow={eventsToShow}
        tournamentIds={tournamentsIds}
        isExpanded={isExpanded}
        isShowEventGroup={isShowEventGroup}
        isShowFlag={isShowFlag}
        isHeadGroupsSortingEnabled={isHeadGroupsSortingEnabled}
        isEventsLoading={isEventsLoading}
        activeHeadGroupsAmount={activeHeadGroupsAmount}
        activeHeadGroups={activeHeadGroups}
        fetchEvents={loadMoreEvents}
        isLoadingMore={isLoadingMore}
        isShowEmpty={isShowEmpty}
        isCollapsibleTournaments={isCollapsibleTournaments}
        lineKey={lineKey}
        isLiveEvents={isLiveEvents}
        isReady={isReady}
      />
    </>
  );
};
