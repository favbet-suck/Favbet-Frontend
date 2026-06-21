import { AText, Box } from '@alf/uikit';
import { DATE_FORMATS_TYPES, LocalizedLink, useI18n } from '@namespace/i18n';
import { getSportIcon, Icon, SportIconId } from '@namespace/icons2';
import { useEventLink } from '@namespace/sports/src/hooks/useEventLink';
import { Event } from '@namespace/sports/src/store/types/event';

import styles from './index.module.css';

const getHighlightedText = (text: string, query: string) => {
  const parts = text.split(new RegExp(`(${query})`, 'gi'));

  return parts.map((part) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <AText key={part} breed="B" size="m" className={styles.highlight}>
        {part}
      </AText>
    ) : (
      part
    )
  );
};

export const EventItem = ({
  event,
  searchQuery,
  onClick
}: {
  event: Event;
  searchQuery: string;
  onClick: () => void;
}) => {
  const { f } = useI18n();
  const eventIcon = getSportIcon(event.sportId as unknown as SportIconId);
  const dateTime = f.getDateTime({ date: event.eventDt * 1000 });
  const eventLink = useEventLink({
    eventId: event.eventId,
    isTopEvents: false,
    event: event as Event & { inprogress: boolean }
  });

  return (
    <LocalizedLink
      className={styles.eventItem}
      to={eventLink}
      onClick={onClick}
    >
      {eventIcon && <Icon name={eventIcon} size="s" />}
      <Box direction="column" gap="xxs" flexGrow="1">
        <AText breed="B" size="m">
          {getHighlightedText(event.eventName, searchQuery)}
        </AText>
        <AText breed="B" size="m">
          {getHighlightedText(event.tournamentName, searchQuery)}
        </AText>
      </Box>
      <Box direction="column" gap="xxs">
        <AText breed="R" size="m" className={styles.text}>
          {dateTime.toFormat(DATE_FORMATS_TYPES.EVENTS_LINE_DATE)}
        </AText>
        <AText breed="B" size="m" className={styles.text}>
          {dateTime.toFormat(DATE_FORMATS_TYPES.EVENTS_LINE_TIME)}
        </AText>
      </Box>
    </LocalizedLink>
  );
};
