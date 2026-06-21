import { useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { CONTROL_MODE_TYPES, REAL_MODE } from '@namespace/games';
import { Icon } from '@namespace/icons2';
import { useGameControls } from '../../../../../hooks';

import styles from './index.module.css';

export const Controls = ({
  serviceName = '',
  serviceURL,
  game,
  onUnAuthorizedPlay,
  onCancelUnAuthorizedPlay,
  setIsDisplayUnavailableScreen,
  controlsMode = CONTROL_MODE_TYPES.REDIRECT,
  onGameClick = () => {},
  gameIndex = 0,
  backTo,
  casinoType
}) => {
  const { gameCode, labels = [] } = game;

  const { onDemoPlayClick } = useGameControls({
    serviceURL,
    game,
    onUnAuthorizedPlay,
    onCancelUnAuthorizedPlay,
    setIsDisplayUnavailableScreen,
    controlsMode,
    onGameClick,
    gameIndex,
    casinoType,
    backTo
  });

  const getDataGtm = useCallback(
    (mode) => {
      const gtmLabel = labels.join(' ');
      const gtmService = serviceName.toLowerCase();

      return `Game-launch ${gtmService} ${mode} ${gameCode} ${gtmLabel}`;
    },
    [serviceName, gameCode, labels]
  );

  return (
    <Box
      align="center"
      justify="center"
      className={clsx(styles.controlReal)}
      data-gtm={getDataGtm(REAL_MODE)}
      onClick={() => onDemoPlayClick(true)}
    >
      <Icon
        size="2xl"
        color="accent_color_6"
        name="icons/general/action/play_fill"
        className={styles.actionIcon}
      />
    </Box>
  );
};
