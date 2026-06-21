import React from 'react';
import { AText, Box } from '@alf/uikit';
import { BET_TYPES } from '../../../../../../../../constants';

import style from './index.module.css';

type BidTypesProps = {
  type?: number | string;
  bidTypes: string[];
};

export const BidTypes = ({ type = 0, bidTypes }: BidTypesProps) => {
  if (Number(type) !== BET_TYPES.MULTI_SYSTEM) {
    return (
      <AText breed="BU" size="m" color="po_txt_color_1" data-role="s-bid-types">
        {bidTypes}
      </AText>
    );
  }

  const isShowThreeDots = bidTypes.length > 3;

  return (
    <Box className={style.wrapper}>
      {bidTypes.slice(0, 3).map((bidType, index) => (
        <AText
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          className={style.bidType}
          breed="BU"
          size="m"
          color="txt_color_3"
        >
          {bidType}
        </AText>
      ))}
      {isShowThreeDots && <span className={style.dots}>...</span>}
    </Box>
  );
};
