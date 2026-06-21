import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { CONTROL_MODE_TYPES, DEMO_MODE, REAL_MODE } from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useLiteMode } from '@namespace/lite-mode';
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
  casinoType,
  link
}) => {
  const { gameCode, hasDemoSupport, labels = [] } = game;

  const { t } = useI18n();
  const liteMode = useLiteMode();

  const { onRealPlayClick, onDemoPlayClick } = useGameControls({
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
    <>
      <Box
        align="center"
        justify="center"
        className={clsx(styles.controlReal)}
        data-gtm={getDataGtm(REAL_MODE)}
        onClick={() => onRealPlayClick(true)}
      >
        <Icon
          size="2xl"
          color="accent_color_6"
          name="icons/general/action/play_fill"
          className={styles.actionIcon}
        />
      </Box>
      {!liteMode && (
        <Box align="between" direction="column" justify="center">
          <Button
            intent="quaternary"
            actionType="color5"
            size="s"
            className={clsx([
              !hasDemoSupport && styles.controlHidden,
              styles.hiddenButton
            ])}
            data-gtm={getDataGtm(DEMO_MODE)}
            {...(link
              ? { component: LocalizedLink, to: link }
              : { onClick: () => onDemoPlayClick(true) })}
          >
            <AText breed="BU" size="m">
              {t('web.games.demo')}
            </AText>
          </Button>
        </Box>
      )}
    </>
  );
};
