import { Box, EmptyState } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { SportbookSkelet } from '../../../../common';
import ButtonLoader from '../../../../common/Pagination/ButtonLoader';
import { EventRow } from './components/EventRow';

import styles from '../../index.module.css';

export const EventsLineBare = ({
  events,
  isMoreEvents,
  showMore,
  isEventsLoading,
  isLiveEvents,
  'data-role': dataRole
}) => {
  const { t } = useI18n();
  const hasEvents = events?.length > 0;

  if (isEventsLoading && !hasEvents) {
    return <SportbookSkelet />;
  }

  if (!hasEvents) {
    return (
      <Box data-role={dataRole && `${dataRole}-empty-state`} direction="column">
        <EmptyState
          image={<Image name="general/looking_for" />}
          Link={LocalizedLink}
          classNames={{ textClassName: styles.emptyStateText }}
          text={t('sportsbook.emptyState.noEvents')}
        />
      </Box>
    );
  }

  return (
    <Box data-role={dataRole} direction="column">
      {events.map((event) => (
        <EventRow
          data-role="live-calendar-event"
          key={event.eventId}
          event={event}
          isLiveEvents={isLiveEvents}
        />
      ))}
      <ButtonLoader
        data-role="live-calendar-btn-show-more"
        isShow={isMoreEvents}
        onNextPage={showMore}
        isLoading={isEventsLoading}
      />
    </Box>
  );
};

export const EventsLine = (props) => (
  <div>
    <EventsLineBare {...props} />
  </div>
);
