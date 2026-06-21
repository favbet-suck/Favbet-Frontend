import { Box } from '@alf/uikit';
import { GoToAllPreMatchButton } from './componets/GoToAllPreMatchButton';
import { LiveCalendarButton } from './componets/LiveCalendarButton';

import styles from './index.module.css';

export const LiveButtonsSection = ({ sport }) => {
  return (
    <Box direction="column" padding="s 0" className={styles.buttonsWrapper}>
      <GoToAllPreMatchButton sport={sport} />
      <LiveCalendarButton />
    </Box>
  );
};
