import { Box, Button } from '@alf/uikit';

import styles from './index.module.css';

export const BonusListShowMoreButton = ({ title, onClick, isFetching }) => {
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
