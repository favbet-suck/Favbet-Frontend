import { clsx } from 'clsx';
import { Box } from '@alf/uikit';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useIsParticipantServing } from '../../selectors/isParticipantServing';

import styles from './index.module.css';

export const Serving = ({ eventId, participantIndex }) => {
  const isParticipantServing = useIsParticipantServing({
    eventId,
    participantIndex
  });
  const isLoggedIn = useIsLoggedIn();

  if (!isParticipantServing) {
    return null;
  }

  return (
    <Box className={clsx(styles.serving, isLoggedIn && styles.withFavorite)} />
  );
};
