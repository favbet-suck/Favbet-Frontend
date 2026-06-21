import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type AmountChipPropsType = {
  amount: number;
};

export const AmountChip: FC<AmountChipPropsType> = ({ amount }) => {
  return (
    <Box className={styles.amountChip} data-role="amount-chip">
      <AText
        breed="BU"
        size="m"
        color="txt_color_4"
        data-role="amount-chip-text"
      >
        {amount}
      </AText>
      <Icon
        color="txt_color_4"
        size="xs"
        name="icons/general/nav/go-to"
        data-role="icon-go-to"
      />
    </Box>
  );
};
