import { useComponentConfig } from '@namespace/cms';
import { EventsLineTitle, Line } from '../../common';
import EventsLineHeader from '../../common/EventsLineHeader';
import { MODE } from '../../constants';
import { useActiveHeadGroups } from '../../hooks/useActiveHeadGroups';
import { useEventField } from '../../store';

export const TopEventsLine = ({
  sportId,
  isLoading,
  lineKey,
  eventsIdsBySport = []
}) => {
  const {
    isHeadGroupsSortingEnabled,
    isShowEventGroup,
    activeHeadGroupsAmount
  } = useComponentConfig();

  const sportName = useEventField(eventsIdsBySport?.[0]?.[0], 'sportName');

  const [activeHeadGroups, setActiveHeadGroups] = useActiveHeadGroups(
    isHeadGroupsSortingEnabled,
    activeHeadGroupsAmount,
    sportId,
    MODE.PRE_MATCH
  );

  return (
    <div>
      <EventsLineHeader
        serviceId={MODE.PRE_MATCH}
        activeHeadGroups={activeHeadGroups}
        isHeadGroupsSortingEnabled={isHeadGroupsSortingEnabled}
        setActiveHeadGroups={setActiveHeadGroups}
        isCollapsible={false}
        borderBottom={true}
      >
        <EventsLineTitle title={sportName} sportId={sportId} />
      </EventsLineHeader>
      <Line
        eventsToShow={eventsIdsBySport}
        isShowEventGroup={isShowEventGroup}
        isEventsLoading={isLoading}
        sportSlug={sportName}
        activeHeadGroups={activeHeadGroups}
        isCategoriesExpanded={true}
        lineKey={lineKey}
      />
    </div>
  );
};
