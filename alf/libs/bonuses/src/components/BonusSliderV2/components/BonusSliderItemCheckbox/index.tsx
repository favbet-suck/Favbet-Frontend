import { ReactElement } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type BonusSliderItemCheckboxProps = {
  isErrorOutline?: boolean;
  isShowOutline?: boolean;
  className?: string;
};

export const BonusSliderItemCheckbox = ({
  isErrorOutline,
  isShowOutline,
  className
}: BonusSliderItemCheckboxProps): ReactElement => {
  if (isErrorOutline) {
    return (
      <Box left="s" bottom="s">
        <Icon name="icons/casino_ua/error2" size="ms" />
      </Box>
    );
  }

  return (
    <Box
      left="s"
      bottom="s"
      align="center"
      justify="center"
      className={clsx(styles.checkbox, className)}
    >
      {isShowOutline && <Icon name="icons/general/bonusesCheckbox" size="s" />}
    </Box>
  );
};
