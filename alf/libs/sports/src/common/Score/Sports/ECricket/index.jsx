import { useEventFields } from '../../../../store';
import { CricketTemplate } from '../../common/CricketTemplate';
import { getECricketScore } from './utils';

const ECricket = ({ eventId, byResultType, isShortVersion, lineView }) => {
  const { participants, eventServing } = useEventFields({
    eventId,
    fields: ['participants', 'eventServing']
  });

  const fullScore = getECricketScore({
    byResultType,
    isShortVersion,
    eventServing,
    participants
  });

  return (
    <CricketTemplate
      lineView={lineView}
      fullScore={fullScore}
      isShortVersion={isShortVersion}
    />
  );
};

export default ECricket;
