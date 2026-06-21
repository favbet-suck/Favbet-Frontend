import React from 'react';
import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { formatType } from '../../../../../../utils/formatType';
import { ResultIcon } from '../../../../../BetDetails2/components/DetailsInfoBlock/components/ResultIcon';
import { BidTypes } from './components/BidTypes';

import style from './index.module.css';

type StatusProps = {
  type?: number | string;
  result?: string;
  sBidTypes?: string[];
  cardCoef?: number | string;
};

export const Status = ({
  type = 0,
  result = '',
  sBidTypes = [],
  cardCoef = 0
}: StatusProps) => {
  const { t } = useI18n();

  return (
    <div className={style.status}>
      <ResultIcon eventResult={String(result)} size="xs" />
      <AText
        breed="BU"
        size="m"
        color="po_txt_color_1"
        data-role="bet-status"
        className={style.metadata}
      >
        {t(`bets.details.result.${String(result).toLowerCase()}`)} |{' '}
        {t(`bets.betsDetails.info.bidType.${formatType(type)}`)}
      </AText>
      <AText
        breed="BU"
        size="m"
        color="po_txt_color_1"
        className={style.cardCoef}
      >
        {cardCoef}
      </AText>
      <BidTypes type={type} bidTypes={sBidTypes} />
    </div>
  );
};
