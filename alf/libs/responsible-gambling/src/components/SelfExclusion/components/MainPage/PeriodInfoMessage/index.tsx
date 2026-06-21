import { FC } from 'react';
import { AText } from '@alf/uikit';
import { useSelfExclusionPeriod } from '../../../../../hooks/useSelfExclusionPeriod';
import { Timer } from '../../../../Limits/components/RemainingLimit/components/Timer';
import { SelfExclusionData } from '../../../types';

interface IProps {
  limit: SelfExclusionData;
}

const PeriodInfoMessage: FC<IProps> = ({ limit }) => {
  const { activeTill } = limit;
  const period = useSelfExclusionPeriod(limit);

  const { title, subtitle = '' } = period || {};

  if (!period) {
    return null;
  }

  return (
    <>
      <AText breed="B" size="l" color="po_txt_color_1">
        {`${title} ${subtitle}`}
      </AText>
      &nbsp;
      <Timer size="l" periodEndDt={activeTill} />
    </>
  );
};

export default PeriodInfoMessage;
