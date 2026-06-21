import { SERVICE_IDS, SERVICE_IDS_TYPES_MAP } from '@namespace/bets';
import { EVENT_STATUS } from '../../constants';
import { useEventFields } from '../../store';
import Score from '../Score';

const LiveScore = ({ eventId, ...rest }) => {
  const { eventStatusType, scoreboard, serviceId } = useEventFields({
    eventId,
    fields: ['eventStatusType', 'scoreboard', 'serviceId']
  });

  return (
    (serviceId === SERVICE_IDS[SERVICE_IDS_TYPES_MAP.LIVE] ||
      (eventStatusType === EVENT_STATUS.FINISHED && scoreboard)) && (
      <Score eventId={eventId} {...rest} />
    )
  );
};

export default LiveScore;
