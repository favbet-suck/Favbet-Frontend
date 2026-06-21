import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useOutcomeCalculation } from '@namespace/common';

import styles from '../../../../index.module.css';

type BonusProps = {
  eventName?: string;
  outcomeCoef?: number | string;
};

const Bonus = ({ eventName = '', outcomeCoef = 0 }: BonusProps) => {
  const outcomeCalculation = useOutcomeCalculation();

  return (
    <Box align="center" margin="s m s s">
      <AText
        data-role="outcome-market-name"
        breed="B"
        size="m"
        color="po_txt_color_1"
      >
        {eventName}
      </AText>
      <AText
        className={styles.resultCoef}
        breed="B"
        size="l"
        color="po_txt_color_1"
        data-role="outcome-coef"
      >
        {outcomeCalculation(outcomeCoef)}
      </AText>
    </Box>
  );
};

export { Bonus };
