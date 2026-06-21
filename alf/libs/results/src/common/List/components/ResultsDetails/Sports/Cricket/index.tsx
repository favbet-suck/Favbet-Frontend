import { AText } from '@alf/uikit';
import { getCricketScore } from '@namespace/sports';
import { SportEventItem } from '../../../../../../store/types';

const Cricket = ({ eventData }: { eventData: SportEventItem }) => {
  const {
    scoreboard,
    eventResultId,
    sportformId: sportFormId,
    participants
  } = eventData;
  const { byResultType = [], total } = scoreboard || {};
  const totalResult = getCricketScore({
    byResultType,
    eventResultId,
    sportFormId,
    participants,
    total,
    isAlwaysDisplayScore: true
  }).join(' : ');

  return (
    <AText breed="B" size="s" color="line_infotxt_5">
      {totalResult}
    </AText>
  );
};

export default Cricket;
