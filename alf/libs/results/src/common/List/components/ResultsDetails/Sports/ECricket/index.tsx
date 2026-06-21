import { useMemo } from 'react';
import { AText } from '@alf/uikit';
import { getECricketScore } from '@namespace/sports';
import { SportEventItem } from '../../../../../../store/types';

const ECricket = ({ eventData }: { eventData: SportEventItem }) => {
  const { scoreboard, participants, sportformId: sportFormId } = eventData;
  const { byResultType = [], total } = scoreboard;
  const totalScore = useMemo(
    () =>
      getECricketScore({
        byResultType,
        participants,
        total,
        sportFormId,
        isAlwaysDisplayScore: true
      }).join(' : '),
    [byResultType, participants, sportFormId, total]
  );

  return (
    <AText color="line_infotxt_5" size="s">
      {totalScore}
    </AText>
  );
};

export default ECricket;
