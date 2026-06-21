import { usePreMatchEventState } from '../../hooks/usePreMatchEventState';
import EventLabel from '../EventLabel';

import styles from './index.module.css';

const EventDate = ({ eventId, lineView, isWithTZ, 'data-role': dataRole }) => {
  const { eventDate } = usePreMatchEventState(eventId, isWithTZ);

  return (
    <EventLabel
      data-role={dataRole}
      className={`${styles.eventDate} ${lineView ? styles[lineView] : ''}`}
      text={eventDate}
    />
  );
};

export default EventDate;
