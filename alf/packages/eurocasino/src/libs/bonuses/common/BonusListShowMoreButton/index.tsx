import { FC } from 'react';
import { Box, Button } from '@alf/uikit';

import styles from './index.module.css';

type BonusListShowMoreButtonType = {
  title: string;
  onClick: () => void;
  isFetching: boolean;
};

export const BonusListShowMoreButton: FC<BonusListShowMoreButtonType> = ({
  title,
  onClick,
  isFetching
}) => {
  return (
    <Box
      component={Button} // large border radius being applied if using button directly
      className={styles.showMoreButtonBlock}
      align="center"
      justify="center"
      size="m"
      actionType="color3"
      intent="quaternary"
      onClick={onClick}
      processing={isFetching}
    >
      {title}
    </Box>
  );
};
