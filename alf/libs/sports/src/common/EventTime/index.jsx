import { usePreMatchEventState } from '../../hooks/usePreMatchEventState';
import EventLabel from '../EventLabel';

import styles from './index.module.css';

const EventTime = ({
  eventId,
  lineView = '',
  isWithTZ,
  'data-role': dataRole
}) => {
  const { eventTime } = usePreMatchEventState(eventId, isWithTZ);

  return (
    <EventLabel
      data-role={dataRole}
      text={eventTime}
      className={`${styles.time} ${lineView ? styles[lineView] : ''}`}
    />
  );
};

export default EventTime;
